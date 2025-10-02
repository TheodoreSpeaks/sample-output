import { DurableObject } from "cloudflare:workers";
import { drizzle, DrizzleSqliteDODatabase } from "drizzle-orm/durable-sqlite";
import { eq, inArray } from "drizzle-orm";
import { migrate } from "drizzle-orm/durable-sqlite/migrator";
import migrations from "../../../user-shard-drizzle/migrations";
import * as schema from "./schema";
import type {LoadMapResponse,
  SaveMapResponse,
  ErrorResponse,
  LoadLocationResponse,
  SaveLocationResponse,
  LoadStampsResponse,
  SaveStampsResponse,
  LoadAdminResponse,
  SaveAdminResponse
} from "@shared/types/request-response-schemas";
import type { Change } from "@shared/types/mapEvents";
import { handleChange } from "./handlers";

type UserShardEnv = {
  DB: D1Database;
  USER_SHARD: DurableObjectNamespace;
  BUCKET: R2Bucket;
  BETTER_AUTH_SECRET: string;
};

export class UserShard extends DurableObject<UserShardEnv> {
  private db: DrizzleSqliteDODatabase<typeof schema>;
  private storage: DurableObjectStorage;

  constructor(ctx: DurableObjectState, env: UserShardEnv) {
    super(ctx, env);
    this.storage = ctx.storage;
    this.db = drizzle(this.storage, { schema, logger: true });

    // Run migrations before accepting any requests
    ctx.blockConcurrencyWhile(async () => {
      await this.migrate();
    });
  }

  private async migrate() {
    await migrate(this.db, migrations);
  }

  async loadMap(userId: string): Promise<LoadMapResponse | ErrorResponse> {
    try {
      // Query all locations
      const locations = await this.db.select().from(schema.locations);

      // Query user stamps for this user
      const userStamps = await this.db
        .select()
        .from(schema.userStamps)
        .where(eq(schema.userStamps.user_id, userId));

      return {
        data: {
          locations,
          userStamps,
        },
      };
    } catch (error) {
      console.error("Error loading map:", error);
      return {
        error: "Failed to load map",
        success: false,
        statusCode: 500,
      };
    }
  }

  async saveMap(
    changes: Change[]
  ): Promise<SaveMapResponse | ErrorResponse> {
    try {
      let processedCount = 0;
      const failedChanges: Change[] = [];

      for (const change of changes) {
        try {
          await handleChange(this.db, change);
          processedCount++;
        } catch (error) {
          console.error("Error processing change:", error, change);
          failedChanges.push(change);
        }
      }

      return {
        success: true,
        processedCount,
        totalChanges: changes.length,
        ...(failedChanges.length > 0 && { failedChanges }),
      } as SaveMapResponse;
    } catch (error) {
      console.error("Error saving map:", error);
      return {
        error: "Failed to save map changes",
        success: false,
        statusCode: 500,
      };
    }
  }


  async loadLocation(locationId: string): Promise<LoadLocationResponse | ErrorResponse> {
    try {
      // Query the location by ID
      const locationResults = await this.db
        .select()
        .from(schema.locations)
        .where(eq(schema.locations.id, locationId))
        .limit(1);

      if (locationResults.length === 0) {
        return {
          error: "Location not found",
          success: false,
          statusCode: 404,
        };
      }

      const location = locationResults[0];

      // Query user stamps for this location
      const userStampResults = await this.db
        .select()
        .from(schema.userStamps)
        .where(eq(schema.userStamps.location_id, locationId))
        .limit(1);

      const userStamp = userStampResults.length > 0 ? userStampResults[0] : null;
      const hasVisited = userStamp !== null;

      return {
        data: {
          location,
          hasVisited,
          userStamp,
        },
      };
    } catch (error) {
      console.error("Error loading location:", error);
      return {
        error: "Failed to load location",
        success: false,
        statusCode: 500,
      };
    }
  }

  async saveLocation(
    locationId: string,
    changes: Change[]
  ): Promise<SaveLocationResponse | ErrorResponse> {
    try {
      let processedCount = 0;
      const failedChanges: Change[] = [];

      for (const change of changes) {
        try {
          await handleChange(this.db, change);
          processedCount++;
        } catch (error) {
          console.error("Error processing change:", error, change);
          failedChanges.push(change);
        }
      }

      return {
        success: true,
        processedCount,
        totalChanges: changes.length,
        ...(failedChanges.length > 0 && { failedChanges }),
      } as SaveLocationResponse;
    } catch (error) {
      console.error("Error saving location:", error);
      return {
        error: "Failed to save location changes",
        success: false,
        statusCode: 500,
      };
    }
  }


  async loadStamps(): Promise<LoadStampsResponse | ErrorResponse> {
    try {
      // Get all locations (total count)
      const allLocations = await this.db.select().from(schema.locations);
      const totalLocations = allLocations.length;

      // Get all user stamps with joined location data
      const userStampsWithLocations = await this.db
        .select({
          stamp_id: schema.userStamps.id,
          user_id: schema.userStamps.user_id,
          location_id: schema.userStamps.location_id,
          photo_url: schema.userStamps.photo_url,
          visited_at: schema.userStamps.visited_at,
          created_at: schema.userStamps.created_at,
          name: schema.locations.name,
          description: schema.locations.description,
          lat: schema.locations.lat,
          lng: schema.locations.lng,
          address: schema.locations.address,
          article_content: schema.locations.article_content,
          image_url: schema.locations.image_url,
        })
        .from(schema.userStamps)
        .innerJoin(
          schema.locations,
          eq(schema.userStamps.location_id, schema.locations.id)
        );

      const collectedCount = userStampsWithLocations.length;
      const percentage = totalLocations > 0
        ? Math.round((collectedCount / totalLocations) * 100)
        : 0;

      return {
        data: {
          stamps: userStampsWithLocations,
          stats: {
            total: totalLocations,
            collected: collectedCount,
            percentage,
          },
        },
      };
    } catch (error) {
      console.error("Error loading stamps:", error);
      return {
        error: "Failed to load stamps",
        success: false,
        statusCode: 500,
      };
    }
  }

  async saveStamps(
    changes: Change[]
  ): Promise<SaveStampsResponse | ErrorResponse> {
    try {
      let processedCount = 0;
      const failedChanges: Change[] = [];

      for (const change of changes) {
        try {
          await handleChange(this.db, change);
          processedCount++;
        } catch (error) {
          console.error("Error processing change:", error, change);
          failedChanges.push(change);
        }
      }

      return {
        success: true,
        processedCount,
        totalChanges: changes.length,
        ...(failedChanges.length > 0 && { failedChanges }),
      } as SaveStampsResponse;
    } catch (error) {
      console.error("Error saving stamps:", error);
      return {
        error: "Failed to save stamps changes",
        success: false,
        statusCode: 500,
      };
    }
  }


  async loadAdmin(): Promise<LoadAdminResponse | ErrorResponse> {
    try {
      // Query all locations from the database
      const locations = await this.db.select().from(schema.locations);

      return {
        data: {
          locations,
          editingLocation: null,
        },
      };
    } catch (error) {
      console.error("Error loading admin:", error);
      return {
        error: "Failed to load admin",
        success: false,
        statusCode: 500,
      };
    }
  }

  async saveAdmin(
    changes: Change[]
  ): Promise<SaveAdminResponse | ErrorResponse> {
    try {
      let processedCount = 0;
      const failedChanges: Change[] = [];

      for (const change of changes) {
        try {
          await handleChange(this.db, change);
          processedCount++;
        } catch (error) {
          console.error("Error processing change:", error, change);
          failedChanges.push(change);
        }
      }

      return {
        success: true,
        processedCount,
        totalChanges: changes.length,
        ...(failedChanges.length > 0 && { failedChanges }),
      } as SaveAdminResponse;
    } catch (error) {
      console.error("Error saving admin:", error);
      return {
        error: "Failed to save admin changes",
        success: false,
        statusCode: 500,
      };
    }
  }

}
