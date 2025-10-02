import type { DrizzleSqliteDODatabase } from "drizzle-orm/durable-sqlite";
import type * as schema from "~/durable-objects/user-shard/schema";

export type BaseStampsEvent =
  | {
      type: "view-stamp-detail";
      stampId: string;
    }
  | {
      type: "delete-stamp";
      stampId: string;
      locationId: string;
      // Reversal information - all data needed to restore the stamp
      photoUrl: string | null;
      visitedAt: Date;
    };

export type StampsEvent = BaseStampsEvent;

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
export type Change = BaseStampsEvent & PersistenceMetadata;

/**
 * Client-side event type (alias for BaseStampsEvent)
 */
export type EditorEvent = BaseStampsEvent;

/**
 * Types for change handlers
 */
export type ChangeType = Change["type"];

export type ChangeHandler<T extends Change = Change> = (
  db: DrizzleSqliteDODatabase<typeof schema>,
  change: T
) => Promise<{ success: boolean; result?: unknown }>;

export type AssertNever = (x: never) => never;
