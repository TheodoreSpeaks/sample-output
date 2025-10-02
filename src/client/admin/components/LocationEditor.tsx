import { Component, Show } from "solid-js";
import { useAdmin } from "../AdminContext";
import { Button } from "~/components/ui/button";
import {
  TextField,
  TextFieldInput,
  TextFieldLabel,
  TextFieldTextArea,
} from "~/components/ui/text-field";
import ImageUploader from "./ImageUploader";

const LocationEditor: Component = () => {
  const { store, emitEvent } = useAdmin();

  const handleFieldChange = (field: string, value: string | number) => {
    if (!store.editingLocation) return;

    emitEvent({
      type: "UPDATE_EDITING_LOCATION",
      field,
      value,
    });
  };

  const handleCancel = () => {
    emitEvent({
      type: "CLEAR_EDITING_LOCATION",
    });
  };

  const handleSave = () => {
    if (!store.editingLocation) return;

    const isNew = !store.editingLocation.id;

    if (isNew) {
      // Create new location
      emitEvent({
        type: "CREATE_LOCATION",
        locationData: {
          name: store.editingLocation.name,
          description: store.editingLocation.description,
          lat: store.editingLocation.lat,
          lng: store.editingLocation.lng,
          address: store.editingLocation.address,
          article_content: store.editingLocation.article_content,
          image_url: store.editingLocation.image_url,
        },
      });
    } else {
      // Update existing location
      emitEvent({
        type: "UPDATE_LOCATION",
        locationId: store.editingLocation.id,
        locationData: {
          name: store.editingLocation.name,
          description: store.editingLocation.description,
          lat: store.editingLocation.lat,
          lng: store.editingLocation.lng,
          address: store.editingLocation.address,
          article_content: store.editingLocation.article_content,
          image_url: store.editingLocation.image_url,
        },
      });
    }
  };

  return (
    <Show when={store.editingLocation}>
      <div class="card p-6 space-y-6">
        <div class="flex justify-between items-center">
          <h3 class="text-lg font-semibold">
            {store.editingLocation!.id ? "Edit Location" : "New Location"}
          </h3>
          <div class="flex gap-2">
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField>
            <TextFieldLabel for="name">Name *</TextFieldLabel>
            <TextFieldInput
              id="name"
              value={store.editingLocation!.name}
              onInput={(e: InputEvent) => handleFieldChange("name", (e.currentTarget as HTMLInputElement).value)}
              placeholder="Enter location name"
            />
          </TextField>

          <TextField>
            <TextFieldLabel for="address">Address</TextFieldLabel>
            <TextFieldInput
              id="address"
              value={store.editingLocation!.address || ""}
              onInput={(e: InputEvent) => handleFieldChange("address", (e.currentTarget as HTMLInputElement).value)}
              placeholder="Enter address"
            />
          </TextField>

          <TextField>
            <TextFieldLabel for="lat">Latitude *</TextFieldLabel>
            <TextFieldInput
              id="lat"
              type="number"
              step="any"
              value={store.editingLocation!.lat}
              onInput={(e: InputEvent) => handleFieldChange("lat", parseFloat((e.currentTarget as HTMLInputElement).value) || 0)}
              placeholder="Enter latitude"
            />
          </TextField>

          <TextField>
            <TextFieldLabel for="lng">Longitude *</TextFieldLabel>
            <TextFieldInput
              id="lng"
              type="number"
              step="any"
              value={store.editingLocation!.lng}
              onInput={(e: InputEvent) => handleFieldChange("lng", parseFloat((e.currentTarget as HTMLInputElement).value) || 0)}
              placeholder="Enter longitude"
            />
          </TextField>
        </div>

        <TextField>
          <TextFieldLabel for="description">Description</TextFieldLabel>
          <TextFieldTextArea
            id="description"
            value={store.editingLocation!.description || ""}
            onInput={(e: InputEvent) => handleFieldChange("description", (e.currentTarget as HTMLTextAreaElement).value)}
            placeholder="Enter a brief description"
            rows={3}
          />
        </TextField>

        <TextField>
          <TextFieldLabel for="article_content">Article Content</TextFieldLabel>
          <TextFieldTextArea
            id="article_content"
            value={store.editingLocation!.article_content || ""}
            onInput={(e: InputEvent) => handleFieldChange("article_content", (e.currentTarget as HTMLTextAreaElement).value)}
            placeholder="Enter detailed article content"
            rows={8}
          />
        </TextField>

        <div class="space-y-2">
          <TextFieldLabel>Location Image</TextFieldLabel>
          <ImageUploader />
        </div>
      </div>
    </Show>
  );
};

export default LocationEditor;
