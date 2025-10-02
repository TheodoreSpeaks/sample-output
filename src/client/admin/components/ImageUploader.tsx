import { Component, Show, createSignal } from "solid-js";
import { useAdmin } from "../AdminContext";
import { Button } from "~/components/ui/button";
import {
  TextField,
  TextFieldInput,
} from "~/components/ui/text-field";
import { Icon } from "solid-heroicons";
import { photo, xMark } from "solid-heroicons/outline";

const ImageUploader: Component = () => {
  const { store, emitEvent } = useAdmin();
  const [uploading, setUploading] = createSignal(false);

  const handleImageUrlChange = (url: string) => {
    if (!store.editingLocation) return;

    emitEvent({
      type: "UPDATE_EDITING_LOCATION",
      field: "image_url",
      value: url,
    });
  };

  const handleFileSelect = async (event: Event) => {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    // Basic validation
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB");
      return;
    }

    setUploading(true);

    try {
      // Create FormData
      const formData = new FormData();
      formData.append("file", file);

      // Upload to server
      const response = await fetch("/api/upload-image", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const data = await response.json();

      const result = data as { url?: string };
      if (result.url) {
        handleImageUrlChange(result.url);
      } else {
        throw new Error("No URL returned from upload");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload image. Please try again.");
    } finally {
      setUploading(false);
      // Reset input
      input.value = "";
    }
  };

  const handleRemoveImage = () => {
    handleImageUrlChange("");
  };

  return (
    <div class="space-y-4">
      <Show
        when={store.editingLocation?.image_url}
        fallback={
          <div class="border-2 border-dashed border-border rounded-lg p-8 text-center">
            <Icon path={photo} class="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
            <p class="text-sm text-muted-foreground mb-4">
              No image uploaded yet
            </p>
            <div class="flex flex-col gap-2 items-center">
              <TextFieldInput
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                disabled={uploading()}
                class="max-w-xs"
              />
              <Show when={uploading()}>
                <p class="text-sm text-muted-foreground">Uploading...</p>
              </Show>
            </div>
          </div>
        }
      >
        <div class="relative">
          <img
            src={store.editingLocation!.image_url!}
            alt="Location preview"
            class="w-full h-64 object-cover rounded-lg"
          />
          <Button
            variant="destructive"
            size="sm"
            class="absolute top-2 right-2"
            onClick={handleRemoveImage}
          >
            <Icon path={xMark} class="w-4 h-4 mr-1" />
            Remove
          </Button>
        </div>
        <div class="flex items-center gap-2">
          <TextFieldInput
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            disabled={uploading()}
          />
          <Show when={uploading()}>
            <p class="text-sm text-muted-foreground">Uploading...</p>
          </Show>
        </div>
      </Show>

      <div class="space-y-2">
        <p class="text-sm text-muted-foreground">Or enter image URL directly:</p>
        <TextFieldInput
          type="url"
          value={store.editingLocation?.image_url || ""}
          onInput={(e: InputEvent) => handleImageUrlChange((e.currentTarget as HTMLInputElement).value)}
          placeholder="https://example.com/image.jpg"
        />
      </div>
    </div>
  );
};

export default ImageUploader;
