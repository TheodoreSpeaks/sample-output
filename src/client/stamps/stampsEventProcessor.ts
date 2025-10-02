import type { SetStoreFunction } from "solid-js/store";
import type { StampsStore } from "./StampsContext";
import type { StampsEvent } from "@shared/types/stampsEvents";

export function processStampsEventQueue(
  events: StampsEvent[],
  store: StampsStore,
  setStore: SetStoreFunction<StampsStore>
) {
  for (const event of events) {
    processStampsEvent(event, store, setStore);
  }
}

export function processStampsEvent(
  event: StampsEvent,
  store: StampsStore,
  setStore: SetStoreFunction<StampsStore>
) {
  switch (event.type) {
    case "view-stamp-detail":
      handleViewStampDetail(event, store, setStore);
      break;
    case "delete-stamp":
      handleDeleteStamp(event, store, setStore);
      break;
    default:
      console.warn("Unknown stamps event type:", event);
  }
}

function handleViewStampDetail(
  event: Extract<StampsEvent, { type: "view-stamp-detail" }>,
  store: StampsStore,
  setStore: SetStoreFunction<StampsStore>
) {
  // Update selected stamp ID in context
  setStore("selectedStampId", event.stampId);
}

function handleDeleteStamp(
  event: Extract<StampsEvent, { type: "delete-stamp" }>,
  store: StampsStore,
  setStore: SetStoreFunction<StampsStore>
) {
  // Remove stamp from stamps array
  setStore("data", "stamps", (stamps) =>
    stamps.filter((stamp) => stamp.id !== event.stampId)
  );

  // Update stats - decrement collected count and recalculate percentage
  setStore("data", "stats", (stats) => {
    const newCollected = stats.collected - 1;
    const newPercentage =
      stats.total > 0 ? Math.round((newCollected / stats.total) * 100) : 0;
    return {
      total: stats.total,
      collected: newCollected,
      percentage: newPercentage,
    };
  });

  // Clear selected stamp if it was the deleted one
  if (store.selectedStampId === event.stampId) {
    setStore("selectedStampId", null);
  }
}