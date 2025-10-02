import { Component, For } from "solid-js";
import { useMap } from "../MapContext";

const LocationMarkers: Component<{ onMarkerClick: (locationId: string) => void }> = (props) => {
  const { store } = useMap();

  return (
    <>
      <For each={store.locations}>
        {(location) => (
          <div
            class="absolute cursor-pointer transition-transform hover:scale-110"
            style={{
              left: `${location.lng}px`,
              top: `${location.lat}px`,
            }}
            onClick={() => props.onMarkerClick(location.id)}
          >
            <div class="relative">
              {location.isVisited ? (
                <div class="w-8 h-8 bg-green-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                  <span class="text-white text-xs">✓</span>
                </div>
              ) : (
                <div class="w-8 h-8 bg-red-500 rounded-full border-2 border-white shadow-lg" />
              )}
              <div class="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-white" />
            </div>
          </div>
        )}
      </For>
    </>
  );
};

export default LocationMarkers;
