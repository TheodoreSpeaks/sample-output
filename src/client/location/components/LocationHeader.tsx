import { Component, Show } from "solid-js";
import { useLocation } from "../LocationContext";

const LocationHeader: Component = () => {
  const { store } = useLocation();

  return (
    <div class="relative overflow-hidden rounded-lg border-4 border-black bg-white p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      <Show when={store.data?.location?.image_url}>
        <div class="mb-6 overflow-hidden rounded border-2 border-black">
          <img
            src={store.data.location.image_url}
            alt={store.data.location.name}
            class="w-full h-64 object-cover"
            style={{
              "image-rendering": "crisp-edges",
              filter: "contrast(1.1) saturate(1.2)",
            }}
          />
        </div>
      </Show>

      <h1 class="text-4xl font-black uppercase tracking-tight mb-2 text-black" style={{
        "text-shadow": "3px 3px 0px rgba(255, 107, 107, 0.3)",
      }}>
        {store.data?.location?.name || "Loading..."}
      </h1>

      <Show when={store.data?.location?.address}>
        <p class="text-lg font-bold text-gray-700 uppercase tracking-wide">
          {store.data.location.address}
        </p>
      </Show>

      <Show when={store.data?.location?.description}>
        <p class="mt-4 text-base font-medium text-gray-800 leading-relaxed border-l-4 border-black pl-4">
          {store.data.location.description}
        </p>
      </Show>
    </div>
  );
};

export default LocationHeader;
