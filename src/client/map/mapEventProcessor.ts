import type { SetStoreFunction } from "solid-js/store";
import type { MapStore } from "./MapContext";
import type { MapEvent } from "@shared/types/mapEvents";

export function processMapEventQueue(
  events: MapEvent[],
  store: MapStore,
  setStore: SetStoreFunction<MapStore>
) {
  for (const event of events) {
    processMapEvent(event, store, setStore);
  }
}

export function processMapEvent(
  event: MapEvent,
  store: MapStore,
  setStore: SetStoreFunction<MapStore>
) {
  switch (event.type) {
    case "view-location-detail":
      setStore("selectedLocationId", event.locationId);
      break;

    case "toggle-location-list":
      // This event tracks sidebar visibility state
      // The actual visibility is managed by UI components
      // but we can use this to track the state if needed
      break;

    default:
      console.warn("Unknown map event type:", event);
  }
}