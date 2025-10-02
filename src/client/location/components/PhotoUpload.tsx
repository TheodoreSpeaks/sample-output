import { Component, createSignal, Show } from "solid-js";
import { useLocation } from "../LocationContext";

const PhotoUpload: Component = () => {
  const { store } = useLocation();
  const [isUploading, setIsUploading] = createSignal(false);
  const [previewUrl, setPreviewUrl] = createSignal<string | null>(null);

  const handleFileSelect = async (e: Event) => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    // TODO: Implement photo upload logic via emitEvent
    // This will be connected when event handlers are created
    console.log("Upload photo functionality to be implemented");
  };

  return (
    <Show when={!store.data?.hasVisited}>
      <div class="rounded-lg border-4 border-black bg-gradient-to-br from-blue-50 to-purple-50 p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <h2 class="text-2xl font-black uppercase tracking-tight mb-6 text-black flex items-center gap-3">
          <span class="inline-block w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 border-2 border-black rounded"></span>
          Mark as Visited
        </h2>

        <div class="space-y-6">
          <div class="bg-white border-4 border-black rounded-lg p-6">
            <p class="text-base font-bold text-gray-800 mb-4 uppercase tracking-wide">
              Upload a photo from your visit
            </p>

            <Show
              when={previewUrl()}
              fallback={
                <label
                  for="photo-upload"
                  class="block cursor-pointer group"
                >
                  <div class="border-4 border-dashed border-gray-400 rounded-lg p-12 text-center transition-all hover:border-black hover:bg-gray-50">
                    <div class="text-6xl mb-4 opacity-40 group-hover:opacity-60 transition-opacity">
                      📸
                    </div>
                    <p class="text-lg font-bold uppercase text-gray-700 tracking-wide">
                      Click to Upload Photo
                    </p>
                    <p class="text-sm font-medium text-gray-500 mt-2">
                      JPG, PNG, or GIF (Max 5MB)
                    </p>
                  </div>
                  <input
                    id="photo-upload"
                    type="file"
                    accept="image/*"
                    class="hidden"
                    onChange={handleFileSelect}
                  />
                </label>
              }
            >
              <div class="space-y-4">
                <div class="overflow-hidden rounded border-4 border-black">
                  <img
                    src={previewUrl()!}
                    alt="Preview"
                    class="w-full h-64 object-cover"
                    style={{
                      "image-rendering": "crisp-edges",
                      filter: "contrast(1.1) saturate(1.2)",
                    }}
                  />
                </div>

                <div class="flex gap-3">
                  <button
                    onClick={handleUpload}
                    disabled={isUploading()}
                    class="flex-1 px-6 py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-black uppercase tracking-wide border-4 border-black rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
                  >
                    {isUploading() ? "Uploading..." : "Confirm Visit"}
                  </button>

                  <label
                    for="photo-upload-change"
                    class="px-6 py-3 bg-white hover:bg-gray-100 text-black font-bold uppercase tracking-wide border-4 border-black rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all cursor-pointer text-center"
                  >
                    Change
                  </label>
                  <input
                    id="photo-upload-change"
                    type="file"
                    accept="image/*"
                    class="hidden"
                    onChange={handleFileSelect}
                  />
                </div>
              </div>
            </Show>
          </div>

          <div class="bg-yellow-100 border-4 border-yellow-600 rounded-lg p-4">
            <div class="flex items-start gap-3">
              <span class="text-2xl">💡</span>
              <div>
                <p class="text-sm font-bold text-yellow-900 uppercase tracking-wide">
                  Tip
                </p>
                <p class="text-sm font-medium text-yellow-800 mt-1">
                  Take a photo at the location to prove your visit and earn your stamp!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Show>
  );
};

export default PhotoUpload;
