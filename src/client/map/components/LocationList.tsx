import { Component, For, Show } from "solid-js";
import { useMap } from "../MapContext";

const LocationList: Component = () => {
  const { store, actions } = useMap();

  return (
    <div class="bg-white rounded-lg shadow-md border-2 border-gray-200 overflow-hidden">
      <div class="bg-gradient-to-r from-red-300 via-yellow-300 to-blue-300 p-4">
        <h3 class="text-lg font-bold text-gray-800">Your Travel Map</h3>
        <p class="text-sm text-gray-700 mt-1">
          {store.locations.filter(l => l.isVisited).length} of {store.locations.length} locations visited
        </p>
      </div>

      <div class="max-h-[500px] overflow-y-auto">
        <Show
          when={store.locations.length > 0}
          fallback={
            <div class="p-6 text-center text-gray-500">
              <p class="text-sm">No locations added yet.</p>
              <p class="text-xs mt-2">Start adding places to track your travels!</p>
            </div>
          }
        >
          <For each={store.locations}>
            {(location) => (
              <div
                class="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
                classList={{
                  "bg-green-50": location.id === store.selectedLocationId,
                }}
                onClick={() => actions.setSelectedLocation(location.id)}
              >
                <div class="flex items-start justify-between">
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-2 mb-1">
                      <h4 class="font-semibold text-gray-900 truncate">
                        {location.name}
                      </h4>
                      <Show when={location.isVisited}>
                        <span
                          class="inline-flex items-center justify-center w-5 h-5 bg-green-500 text-white rounded-full text-xs flex-shrink-0"
                          title="Visited"
                        >
                          ✓
                        </span>
                      </Show>
                    </div>

                    <Show when={location.address}>
                      <p class="text-xs text-gray-600 mb-1 truncate">
                        {location.address}
                      </p>
                    </Show>

                    <Show when={location.description}>
                      <p class="text-sm text-gray-700 line-clamp-2 mt-2">
                        {location.description}
                      </p>
                    </Show>

                    <Show when={location.isVisited && location.visitedAt}>
                      <p class="text-xs text-green-700 mt-2">
                        Visited {new Date(location.visitedAt!).toLocaleDateString()}
                      </p>
                    </Show>
                  </div>

                  <Show when={!location.isVisited}>
                    <div class="ml-3 flex-shrink-0">
                      <div class="w-3 h-3 bg-red-400 rounded-full" />
                    </div>
                  </Show>
                </div>
              </div>
            )}
          </For>
        </Show>
      </div>
    </div>
  );
};

export default LocationList;
