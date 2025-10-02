import type { DrizzleSqliteDODatabase } from "drizzle-orm/durable-sqlite";
import type * as schema from "~/durable-objects/user-shard/schema";

export interface Location {
  id: string;
  name: string;
  description: string | null;
  lat: number;
  lng: number;
  address: string | null;
  article_content: string | null;
  image_url: string | null;
  created_at: Date;
}

export type BaseAdminEvent =
  // Main reversible events
  | {
      type: "create-location";
      locationData: Omit<Location, "id" | "created_at">;
      // For reversal: generated ID will be stored when event is processed
      generatedId?: string;
    }
  | {
      type: "update-location";
      locationId: string;
      oldData: Location;
      newData: Location;
    }
  | {
      type: "delete-location";
      locationId: string;
      locationData: Location; // Full location data for reversal
    }
  | {
      type: "set-editing-location";
      locationId: string | null;
      // For reversal: store previous editing location
      previousLocationId?: string | null;
    }
  // UI helper events (not persisted, optimistic only)
  | {
      type: "UPDATE_EDITING_LOCATION";
      field: string;
      value: string | number;
    }
  | {
      type: "CLEAR_EDITING_LOCATION";
    }
  | {
      type: "CREATE_LOCATION";
      locationData: {
        name: string;
        description: string | null;
        lat: number;
        lng: number;
        address: string | null;
        article_content: string | null;
        image_url: string | null;
      };
    }
  | {
      type: "UPDATE_LOCATION";
      locationId: string;
      locationData: {
        name: string;
        description: string | null;
        lat: number;
        lng: number;
        address: string | null;
        article_content: string | null;
        image_url: string | null;
      };
    }
  | {
      type: "DELETE_LOCATION";
      locationId: string;
    }
  | {
      type: "SET_EDITING_LOCATION";
      locationId: string | null;
      locationData: {
        id: string;
        name: string;
        description: string | null;
        lat: number;
        lng: number;
        address: string | null;
        article_content: string | null;
        image_url: string | null;
      };
    };

export type AdminEvent = BaseAdminEvent;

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
export type Change = BaseAdminEvent & PersistenceMetadata;

/**
 * Client-side event type (alias for BaseAdminEvent)
 */
export type EditorEvent = BaseAdminEvent;

/**
 * Types for change handlers
 */
export type ChangeType = Change["type"];

export type ChangeHandler<T extends Change = Change> = (
  db: DrizzleSqliteDODatabase<typeof schema>,
  change: T
) => Promise<{ success: boolean; result?: unknown }>;

export type AssertNever = (x: never) => never;
