import type { DrizzleSqliteDODatabase } from "drizzle-orm/durable-sqlite";
import type * as schema from "../schema";
import type { Change } from "@shared/types/adminEvents";
import { locations } from "../schema";
import { eq } from "drizzle-orm";

/**
 * Handler for create-location event
 * Inserts a new location record into the locations table
 */
export async function handleCreateLocation(
  db: DrizzleSqliteDODatabase<typeof schema>,
  change: Extract<Change, { type: "create-location" }>
): Promise<{ success: boolean; result?: { locationId: string } }> {
  try {
    // Generate location ID if not provided
    const locationId = change.generatedId || crypto.randomUUID();

    // Insert location record
    await db.insert(locations).values({
      id: locationId,
      name: change.locationData.name,
      description: change.locationData.description,
      lat: change.locationData.lat,
      lng: change.locationData.lng,
      address: change.locationData.address,
      article_content: change.locationData.article_content,
      image_url: change.locationData.image_url,
    });

    return {
      success: true,
      result: { locationId },
    };
  } catch (error) {
    console.error("Error handling create-location:", error);
    return { success: false };
  }
}

/**
 * Handler for update-location event
 * Updates an existing location record in the locations table
 */
export async function handleUpdateLocation(
  db: DrizzleSqliteDODatabase<typeof schema>,
  change: Extract<Change, { type: "update-location" }>
): Promise<{ success: boolean }> {
  try {
    await db
      .update(locations)
      .set({
        name: change.newData.name,
        description: change.newData.description,
        lat: change.newData.lat,
        lng: change.newData.lng,
        address: change.newData.address,
        article_content: change.newData.article_content,
        image_url: change.newData.image_url,
      })
      .where(eq(locations.id, change.locationId));

    return { success: true };
  } catch (error) {
    console.error("Error handling update-location:", error);
    return { success: false };
  }
}

/**
 * Handler for delete-location event
 * Deletes a location record from the locations table
 */
export async function handleDeleteLocation(
  db: DrizzleSqliteDODatabase<typeof schema>,
  change: Extract<Change, { type: "delete-location" }>
): Promise<{ success: boolean }> {
  try {
    await db.delete(locations).where(eq(locations.id, change.locationId));

    return { success: true };
  } catch (error) {
    console.error("Error handling delete-location:", error);
    return { success: false };
  }
}

/**
 * Handler for set-editing-location event
 * This is a UI-only event - no database changes needed
 */
export async function handleSetEditingLocation(
  db: DrizzleSqliteDODatabase<typeof schema>,
  change: Extract<Change, { type: "set-editing-location" }>
): Promise<{ success: boolean }> {
  // No database changes needed for setting editing state
  return { success: true };
}
