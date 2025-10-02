import { Component, Show } from "solid-js";
import { useLocation } from "../LocationContext";

const VisitedStatus: Component = () => {
  const { store } = useLocation();

  return (
    <div class="rounded-lg border-4 border-black bg-white p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
      <h2 class="text-2xl font-black uppercase tracking-tight mb-6 text-black flex items-center gap-3">
        <span class="inline-block w-8 h-8 bg-black rounded-full"></span>
        Visit Status
      </h2>

      <Show
        when={store.data?.hasVisited}
        fallback={
          <div class="text-center py-12">
            <div class="inline-block p-8 border-4 border-dashed border-gray-400 rounded-lg">
              <div class="text-6xl mb-4 opacity-30">📍</div>
              <p class="text-xl font-bold uppercase text-gray-600 tracking-wide">
                Not Yet Visited
              </p>
              <p class="text-sm font-medium text-gray-500 mt-2">
                Upload a photo to mark this location as visited
              </p>
            </div>
          </div>
        }
      >
        <div class="relative">
          {/* Stamp Effect */}
          <div
            class="inline-block relative"
            style={{
              transform: "rotate(-5deg)",
            }}
          >
            <div class="border-8 border-red-600 rounded-lg p-6 bg-red-50 shadow-lg">
              <div class="text-center">
                <p class="text-5xl font-black uppercase text-red-600 tracking-wider mb-2"
                  style={{
                    "text-shadow": "2px 2px 0px rgba(220, 38, 38, 0.3)",
                  }}
                >
                  VISITED
                </p>
                <Show when={store.data?.userStamp?.visited_at}>
                  <p class="text-lg font-bold text-red-700 uppercase">
                    {new Date(store.data.userStamp.visited_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </Show>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div class="absolute -top-2 -right-2 w-12 h-12 bg-yellow-400 border-4 border-black rounded-full flex items-center justify-center text-2xl rotate-12">
            ✓
          </div>
        </div>

        <Show when={store.data?.userStamp?.photo_url}>
          <div class="mt-8">
            <p class="text-sm font-bold uppercase text-gray-700 mb-3 tracking-wide">
              Your Visit Photo
            </p>
            <div class="overflow-hidden rounded border-4 border-black">
              <img
                src={store.data.userStamp.photo_url}
                alt="Visit photo"
                class="w-full h-64 object-cover"
                style={{
                  "image-rendering": "crisp-edges",
                  filter: "contrast(1.1) saturate(1.2)",
                }}
              />
            </div>
          </div>
        </Show>
      </Show>
    </div>
  );
};

export default VisitedStatus;
