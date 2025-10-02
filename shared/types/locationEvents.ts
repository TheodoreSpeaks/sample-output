import type { DrizzleSqliteDODatabase } from "drizzle-orm/durable-sqlite";
import type * as schema from "~/durable-objects/user-shard/schema";

export type BaseLocationEvent =
  | {
      type: "upload-stamp-photo";
      locationId: string;
      photoData: string; // base64 encoded photo data
      stampId?: string; // Will be generated on backend, included for reversal
    }
  | {
      type: "delete-stamp";
      stampId: string;
      locationId: string;
      // Reversal information - all data needed to restore the stamp
      photoUrl: string | null;
      visitedAt: Date;
    };

export type LocationEvent = BaseLocationEvent;

/**
 * Persistence metadata added by the server
 */
export interface PersistenceMetadata {
  id: string;
  timestamp: number;
  description: string;
}

/**
 * Change type for server-side persistence
 * Includes all event data plus persistence metadata
 */
export type Change = BaseLocationEvent & PersistenceMetadata;

/**
 * Client-side event type (alias for BaseLocationEvent)
 */
export type EditorEvent = BaseLocationEvent;

/**
 * Types for change handlers
 */
export type ChangeType = Change["type"];

export type ChangeHandler<T extends Change = Change> = (
  db: DrizzleSqliteDODatabase<typeof schema>,
  change: T
) => Promise<{ success: boolean; result?: unknown }>;

export type AssertNever = (x: never) => never;
