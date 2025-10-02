import type { SetStoreFunction } from "solid-js/store";
import type { AdminStore } from "./AdminContext";
import type { AdminEvent } from "@shared/types/adminEvents";

export function processAdminEventQueue(
  events: AdminEvent[],
  store: AdminStore,
  setStore: SetStoreFunction<AdminStore>
) {
  for (const event of events) {
    processAdminEvent(event, store, setStore);
  }
}

export function processAdminEvent(
  event: AdminEvent,
  store: AdminStore,
  setStore: SetStoreFunction<AdminStore>
) {
  switch (event.type) {
    // Add your event handlers here
    default:
      console.warn("Unknown admin event type:", event);
  }
}