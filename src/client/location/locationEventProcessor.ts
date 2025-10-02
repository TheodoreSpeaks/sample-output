import type { SetStoreFunction } from "solid-js/store";
import type { LocationStore } from "./LocationContext";
import type { LocationEvent } from "@shared/types/locationEvents";

export function processLocationEventQueue(
  events: LocationEvent[],
  store: LocationStore,
  setStore: SetStoreFunction<LocationStore>
) {
  for (const event of events) {
    processLocationEvent(event, store, setStore);
  }
}

export function processLocationEvent(
  event: LocationEvent,
  store: LocationStore,
  setStore: SetStoreFunction<LocationStore>
) {
  switch (event.type) {
    case "upload-stamp-photo":
      handleUploadStampPhoto(event, store, setStore);
      break;
    case "delete-stamp":
      handleDeleteStamp(event, store, setStore);
      break;
    default:
      console.warn("Unknown location event type:", event);
  }
}

function handleUploadStampPhoto(
  event: Extract<LocationEvent, { type: "upload-stamp-photo" }>,
  store: LocationStore,
  setStore: SetStoreFunction<LocationStore>
) {
  // Update context to reflect the visit
  setStore("data", "hasVisited", true);
  setStore("data", "userStamp", {
    id: event.stampId || crypto.randomUUID(), // Use provided ID or generate temporary one
    location_id: event.locationId,
    photo_url: event.photoData, // Temporarily use base64 data as URL until server responds
    visited_at: new Date().toISOString(),
  });
}

function handleDeleteStamp(
  event: Extract<LocationEvent, { type: "delete-stamp" }>,
  store: LocationStore,
  setStore: SetStoreFunction<LocationStore>
) {
  // Update context to remove the visit
  setStore("data", "hasVisited", false);
  setStore("data", "userStamp", null);
}