import { Context, Hono } from "hono";
import { cors } from "hono/cors";
import { zValidator } from "@hono/zod-validator";
import { createAuth } from "./auth";
import type { CloudflareBindings } from "./env";
import {ErrorResponseSchema,
  LoadMapResponseSchema,
  SaveMapRequestSchema,
  SaveMapResponseSchema,
  LoadLocationResponseSchema,
  SaveLocationRequestSchema,
  SaveLocationResponseSchema,
  LoadStampsResponseSchema,
  SaveStampsRequestSchema,
  SaveStampsResponseSchema,
  LoadAdminResponseSchema,
  SaveAdminRequestSchema,
  SaveAdminResponseSchema
} from "@shared/types/request-response-schemas";
import type { Change } from "@shared/types/mapEvents";
import { ContentfulStatusCode } from "hono/utils/http-status";
import z from "zod";

type Variables = {
  auth: ReturnType<typeof createAuth>;
};

export type HonoContext = Context<{
  Bindings: CloudflareBindings;
  Variables: Variables;
}>;

// Helper function to get authenticated user
export async function getAuthenticatedUser(c: HonoContext) {
  const auth = c.get("auth");
  const session = await auth.api.getSession({
    headers: c.req.raw.headers,
  });

  if (!session?.session || !session?.user) {
    return null;
  }

  return session.user;
}

export function send<S extends z.ZodTypeAny>(
  c: Context,
  schema: S,
  data: z.output<S>,
  status: ContentfulStatusCode
) {
  // Runtime assert- disabled in production
  if (c.env.BASE_URL && c.env.BASE_URL.includes("localhost")) {
    try {
      schema.parse(data);
    } catch (error) {
      console.error(
        "🔴 API returning unexpected response, throwing error in local dev mode. Details:"
      );
      console.error("Issues found:", JSON.stringify(error, null, 2));
      console.log("Data returned:", JSON.stringify(data, null, 2));
      console.log("Expected Schema:", JSON.stringify(schema, null, 2));
      throw new Error();
    }
  }
  return c.json(data, status);
}

export function sendError(
  c: Context,
  code: ContentfulStatusCode,
  error: string
) {
  return send(
    c,
    ErrorResponseSchema,
    {
      success: false,
      error,
      statusCode: code,
    },
    code
  );
}

const app = new Hono<{ Bindings: CloudflareBindings; Variables: Variables }>();

// Middleware to initialize auth instance for each request (MUST come first)
app.use("*", async (c, next) => {
  console.log("path request", c.req.path);
  const auth = createAuth(c.env, (c.req.raw as any).cf || {});
  c.set("auth", auth);

  await next();
});

// CORS configuration for auth routes
app.use(
  "/api/auth/**",
  cors({
    origin: "*", // In production, replace with your actual domain
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["POST", "GET", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  })
);

// CORS configuration for API routes
app.use(
  "/api/**",
  cors({
    origin: "*", // In production, replace with your actual domain
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["POST", "GET", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  })
);

// Handle all auth routes
app.all("/api/auth/*", async (c) => {
  const auth = c.get("auth");
  return auth.handler(c.req.raw);
});

// Add 404 route

// Map endpoints
app.get("/api/map/load", async (c) => {
  const user = await getAuthenticatedUser(c);
  if (!user) {
    return sendError(c, 401, "Unauthorized");
  }

  const shardId = c.env.USER_SHARD.idFromName(user.id);
  const userShard = c.env.USER_SHARD.get(shardId);

  const result = await userShard.loadMap(user.id);

  if ("error" in result) {
    return sendError(c, 500, result.error);
  }

  return send(c, LoadMapResponseSchema, result, 200);
});

app.post(
  "/api/map/save",
  zValidator("json", SaveMapRequestSchema),
  async (c) => {
    try {
      const user = await getAuthenticatedUser(c);
      if (!user) {
        return sendError(c, 401, "Unauthorized");
      }

      const { changes } = c.req.valid("json");

      const shardId = c.env.USER_SHARD.idFromName(user.id);
      const userShard = c.env.USER_SHARD.get(shardId);

      const result = await userShard.saveMap(changes as Change[]);
      if ("error" in result) {
        return sendError(c, result.statusCode as any, result.error);
      }

      return send(c, SaveMapResponseSchema, result, 200);
    } catch (error) {
      console.error("Error saving map:", error);
      return sendError(c, 500, "Internal server error");
    }
  }
);


// Location endpoints
app.get("/api/location/load/:locationId", async (c) => {
  const user = await getAuthenticatedUser(c);
  if (!user) {
    return sendError(c, 401, "Unauthorized");
  }

  const locationId = c.req.param("locationId");
  if (!locationId) {
    return sendError(c, 400, "Location ID is required");
  }

  const shardId = c.env.USER_SHARD.idFromName(user.id);
  const userShard = c.env.USER_SHARD.get(shardId);

  const result = await userShard.loadLocation(locationId);

  if ("error" in result) {
    return sendError(c, 500, result.error);
  }

  return send(c, LoadLocationResponseSchema, result, 200);
});

app.post(
  "/api/location/save/:locationId",
  zValidator("json", SaveLocationRequestSchema),
  async (c) => {
    try {
      const user = await getAuthenticatedUser(c);
      if (!user) {
        return sendError(c, 401, "Unauthorized");
      }

      const locationId = c.req.param("locationId");
      if (!locationId) {
        return sendError(c, 400, "Location ID is required");
      }

      const { changes } = c.req.valid("json");

      const shardId = c.env.USER_SHARD.idFromName(user.id);
      const userShard = c.env.USER_SHARD.get(shardId);

      const result = await userShard.saveLocation(locationId, changes as Change[]);
      if ("error" in result) {
        return sendError(c, result.statusCode as any, result.error);
      }

      return send(c, SaveLocationResponseSchema, result, 200);
    } catch (error) {
      console.error("Error saving location:", error);
      return sendError(c, 500, "Internal server error");
    }
  }
);

// Serve location page for any /location/* route
app.get("/location/*", async (c) => {
  try {
    const assetUrl = new URL("/location/index.html", c.req.url).toString();
    const asset = await c.env.ASSETS.fetch(assetUrl);
    return asset as unknown as Response;
  } catch (error) {
    console.error("Error serving location page:", error);
    return c.html("<div>404 - Location Page Not Found</div>", 404);
  }
});


// Stamps endpoints
app.get("/api/stamps/load", async (c) => {
  const user = await getAuthenticatedUser(c);
  if (!user) {
    return sendError(c, 401, "Unauthorized");
  }

  const shardId = c.env.USER_SHARD.idFromName(user.id);
  const userShard = c.env.USER_SHARD.get(shardId);

  const result = await userShard.loadStamps();

  if ("error" in result) {
    return sendError(c, 500, result.error);
  }

  return send(c, LoadStampsResponseSchema, result, 200);
});

app.post(
  "/api/stamps/save",
  zValidator("json", SaveStampsRequestSchema),
  async (c) => {
    try {
      const user = await getAuthenticatedUser(c);
      if (!user) {
        return sendError(c, 401, "Unauthorized");
      }

      const { changes } = c.req.valid("json");

      const shardId = c.env.USER_SHARD.idFromName(user.id);
      const userShard = c.env.USER_SHARD.get(shardId);

      const result = await userShard.saveStamps(changes as Change[]);
      if ("error" in result) {
        return sendError(c, result.statusCode as any, result.error);
      }

      return send(c, SaveStampsResponseSchema, result, 200);
    } catch (error) {
      console.error("Error saving stamps:", error);
      return sendError(c, 500, "Internal server error");
    }
  }
);


// Admin endpoints
app.get("/api/admin/load", async (c) => {
  const user = await getAuthenticatedUser(c);
  if (!user) {
    return sendError(c, 401, "Unauthorized");
  }

  const shardId = c.env.USER_SHARD.idFromName(user.id);
  const userShard = c.env.USER_SHARD.get(shardId);

  const result = await userShard.loadAdmin();

  if ("error" in result) {
    return sendError(c, 500, result.error);
  }

  return send(c, LoadAdminResponseSchema, result, 200);
});

app.post(
  "/api/admin/save",
  zValidator("json", SaveAdminRequestSchema),
  async (c) => {
    try {
      const user = await getAuthenticatedUser(c);
      if (!user) {
        return sendError(c, 401, "Unauthorized");
      }

      const { changes } = c.req.valid("json");

      const shardId = c.env.USER_SHARD.idFromName(user.id);
      const userShard = c.env.USER_SHARD.get(shardId);

      const result = await userShard.saveAdmin(changes as Change[]);
      if ("error" in result) {
        return sendError(c, result.statusCode as any, result.error);
      }

      return send(c, SaveAdminResponseSchema, result, 200);
    } catch (error) {
      console.error("Error saving admin:", error);
      return sendError(c, 500, "Internal server error");
    }
  }
);

app.get("*", (c) => {
  return c.html("<div>404 - Page Not Found :/</div>");
});

export default app;
export { UserShard } from "./durable-objects/user-shard/UserShard";
