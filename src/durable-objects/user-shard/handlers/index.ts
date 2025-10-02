import type { DrizzleSqliteDODatabase } from "drizzle-orm/durable-sqlite";
import type * as schema from "../schema";
import type { Change as MapChange } from "@shared/types/mapEvents";
import type { Change as LocationChange } from "@shared/types/locationEvents";
import type { Change as StampsChange } from "@shared/types/stampsEvents";
import type { Change as AdminChange } from "@shared/types/adminEvents";
import {
  handleUploadStampPhoto,
  handleDeleteStamp as handleDeleteStampLocation,
} from "./locationHandlers";
import {
  handleViewStampDetail,
  handleDeleteStamp as handleDeleteStampStamps,
} from "./stampsHandlers";
import {
  handleCreateLocation,
  handleUpdateLocation,
  handleDeleteLocation,
  handleSetEditingLocation,
} from "./adminHandlers";

type Change = MapChange | LocationChange | StampsChange | AdminChange;

export async function handleChange(
  db: DrizzleSqliteDODatabase<typeof schema>,
  change: Change
): Promise<{ success: boolean; result?: unknown }> {
  switch (change.type) {
    // Map events
    case "view-location-detail":
      // UI-only event, no database persistence needed
      return { success: true };
    case "toggle-location-list":
      // UI-only event, no database persistence needed
      return { success: true };

    // Location events
    case "upload-stamp-photo":
      return handleUploadStampPhoto(db, change);

    // Stamps events
    case "view-stamp-detail":
      return handleViewStampDetail(db, change);
    case "delete-stamp":
      // Handle delete-stamp for both location and stamps contexts
      if ("photoUrl" in change && "visitedAt" in change) {
        // This is a stamps event (has reversal info)
        return handleDeleteStampStamps(db, change);
      } else {
        // This is a location event
        return handleDeleteStampLocation(db, change);
      }

    // Admin events
    case "create-location":
      return handleCreateLocation(db, change);
    case "update-location":
      return handleUpdateLocation(db, change);
    case "delete-location":
      return handleDeleteLocation(db, change);
    case "set-editing-location":
      return handleSetEditingLocation(db, change);

    default:
      throw new Error(`Unhandled change type: ${(change as any).type}`);
  }
}
