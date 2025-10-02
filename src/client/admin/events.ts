/**
 * Admin Events
 *
 * Defines all possible events for the admin page.
 * Each event contains all information needed to execute AND reverse the change.
 *
 * Event Structure:
 * 1. Main reversible events (kebab-case): These are persisted and include full reversal data
 *    - create-location: Creates a new location (includes generatedId for reversal)
 *    - update-location: Updates a location (includes both oldData and newData for reversal)
 *    - delete-location: Deletes a location (includes full locationData for reversal)
 *    - set-editing-location: Sets the editing location (includes previousLocationId for reversal)
 *
 * 2. UI helper events (UPPER_CASE): Optimistic UI updates only, not persisted to backend
 *    - UPDATE_EDITING_LOCATION: Updates a field in the editing location
 *    - CLEAR_EDITING_LOCATION: Clears the editing location
 *    - CREATE_LOCATION: Triggers creation of a location (transformed to create-location with full data)
 *    - UPDATE_LOCATION: Triggers update of a location (transformed to update-location with full data)
 *    - DELETE_LOCATION: Triggers deletion of a location (transformed to delete-location with full data)
 *    - SET_EDITING_LOCATION: Triggers setting editing location (transformed to set-editing-location)
 */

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

// Main reversible events (persisted)
export type CreateLocationEvent = {
  type: "create-location";
  locationData: Omit<Location, "id" | "created_at">;
  // For reversal: generated ID will be stored when event is processed
  generatedId?: string;
};

export type UpdateLocationEvent = {
  type: "update-location";
  locationId: string;
  oldData: Location;
  newData: Location;
};

export type DeleteLocationEvent = {
  type: "delete-location";
  locationId: string;
  locationData: Location; // Full location data for reversal
};

export type SetEditingLocationEvent = {
  type: "set-editing-location";
  locationId: string | null;
  // For reversal: store previous editing location
  previousLocationId?: string | null;
};

// UI helper events (optimistic only, not persisted)
export type UpdateEditingLocationEvent = {
  type: "UPDATE_EDITING_LOCATION";
  field: string;
  value: string | number;
};

export type ClearEditingLocationEvent = {
  type: "CLEAR_EDITING_LOCATION";
};

export type CreateLocationHelperEvent = {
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
};

export type UpdateLocationHelperEvent = {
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
};

export type DeleteLocationHelperEvent = {
  type: "DELETE_LOCATION";
  locationId: string;
};

export type SetEditingLocationHelperEvent = {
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

export type AdminEvent =
  | CreateLocationEvent
  | UpdateLocationEvent
  | DeleteLocationEvent
  | SetEditingLocationEvent
  | UpdateEditingLocationEvent
  | ClearEditingLocationEvent
  | CreateLocationHelperEvent
  | UpdateLocationHelperEvent
  | DeleteLocationHelperEvent
  | SetEditingLocationHelperEvent;
