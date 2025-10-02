import type { DrizzleSqliteDODatabase } from "drizzle-orm/durable-sqlite";
import type * as schema from "~/durable-objects/user-shard/schema";

export type BaseMapEvent =
  | {
      type: "view-location-detail";
      locationId: string;
      previousLocationId: string | null;
    }
  | {
      type: "toggle-location-list";
      isVisible: boolean;
      previousIsVisible: boolean;
    };

export type MapEvent = BaseMapEvent;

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
export type Change = BaseMapEvent & PersistenceMetadata;

/**
 * Client-side event type (alias for BaseMapEvent)
 */
export type EditorEvent = BaseMapEvent;

/**
 * Types for change handlers
 */
export type ChangeType = Change["type"];

export type ChangeHandler<T extends Change = Change> = (
  db: DrizzleSqliteDODatabase<typeof schema>,
  change: T
) => Promise<{ success: boolean; result?: unknown }>;

export type AssertNever = (x: never) => never;
