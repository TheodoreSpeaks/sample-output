import type { DrizzleSqliteDODatabase } from "drizzle-orm/durable-sqlite";
import type * as schema from "../schema";
import type { Change } from "@shared/types/locationEvents";
import { userStamps } from "../schema";
import { eq } from "drizzle-orm";

/**
 * Handler for upload-stamp-photo event
 * Uploads photo to storage and inserts record into user_stamps table
 */
export async function handleUploadStampPhoto(
  db: DrizzleSqliteDODatabase<typeof schema>,
  change: Extract<Change, { type: "upload-stamp-photo" }>
): Promise<{ success: boolean; result?: { stampId: string } }> {
  try {
    // Generate stampId if not provided
    const stampId = change.stampId || crypto.randomUUID();

    // TODO: In a real implementation, you would:
    // 1. Upload the photoData (base64) to your storage service (e.g., R2, S3)
    // 2. Get back a photo URL
    // For now, we'll store the base64 data directly as the URL (not recommended for production)
    const photoUrl = change.photoData;

    // Insert stamp record
    await db.insert(userStamps).values({
      id: stampId,
      user_id: "current-user", // This should come from auth context
      location_id: change.locationId,
      photo_url: photoUrl,
      visited_at: new Date(),
    });

    return {
      success: true,
      result: { stampId },
    };
  } catch (error) {
    console.error("Error handling upload-stamp-photo:", error);
    return { success: false };
  }
}

/**
 * Handler for delete-stamp event
 * Deletes stamp record from user_stamps table
 */
export async function handleDeleteStamp(
  db: DrizzleSqliteDODatabase<typeof schema>,
  change: Extract<Change, { type: "delete-stamp" }>
): Promise<{ success: boolean }> {
  try {
    await db.delete(userStamps).where(eq(userStamps.id, change.stampId));

    return { success: true };
  } catch (error) {
    console.error("Error handling delete-stamp:", error);
    return { success: false };
  }
}
