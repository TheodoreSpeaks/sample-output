import { Component, For, Show } from "solid-js";
import { useAdmin } from "../AdminContext";
import { Button } from "~/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";

const LocationTable: Component = () => {
  const { store, emitEvent } = useAdmin();

  const handleEdit = (location: typeof store.locations[0]) => {
    emitEvent({
      type: "SET_EDITING_LOCATION",
      locationId: location.id,
      locationData: {
        id: location.id,
        name: location.name,
        description: location.description,
        lat: location.lat,
        lng: location.lng,
        address: location.address,
        article_content: location.article_content,
        image_url: location.image_url,
      },
    });
  };

  const handleDelete = (locationId: string) => {
    if (confirm("Are you sure you want to delete this location?")) {
      emitEvent({
        type: "DELETE_LOCATION",
        locationId,
      });
    }
  };

  const handleAddNew = () => {
    emitEvent({
      type: "SET_EDITING_LOCATION",
      locationId: null,
      locationData: {
        id: "",
        name: "",
        description: null,
        lat: 0,
        lng: 0,
        address: null,
        article_content: null,
        image_url: null,
      },
    });
  };

  return (
    <div class="space-y-4">
      <div class="flex justify-between items-center">
        <h3 class="text-lg font-semibold">Locations</h3>
        <Button onClick={handleAddNew}>Add New Location</Button>
      </div>

      <Show
        when={store.locations.length > 0}
        fallback={
          <div class="card p-6 text-center text-muted-foreground">
            No locations yet. Click "Add New Location" to get started.
          </div>
        }
      >
        <div class="card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Coordinates</TableHead>
                <TableHead>Image</TableHead>
                <TableHead class="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <For each={store.locations}>
                {(location) => (
                  <TableRow>
                    <TableCell class="font-medium">{location.name}</TableCell>
                    <TableCell>
                      {location.address || <span class="text-muted-foreground">No address</span>}
                    </TableCell>
                    <TableCell>
                      <span class="text-sm text-muted-foreground">
                        {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Show
                        when={location.image_url}
                        fallback={<span class="text-muted-foreground text-sm">No image</span>}
                      >
                        <img
                          src={location.image_url!}
                          alt={location.name}
                          class="w-12 h-12 object-cover rounded"
                        />
                      </Show>
                    </TableCell>
                    <TableCell class="text-right">
                      <div class="flex gap-2 justify-end">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(location)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(location.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </For>
            </TableBody>
          </Table>
        </div>
      </Show>
    </div>
  );
};

export default LocationTable;
