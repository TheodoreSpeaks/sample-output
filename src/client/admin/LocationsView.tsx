import { Component } from "solid-js";
import { useAdmin } from "./AdminContext";
import LocationTable from "./components/LocationTable";
import LocationEditor from "./components/LocationEditor";

const LocationsView: Component = () => {
  const { store } = useAdmin();

  return (
    <div class="space-y-6">
      <div>
        <h2 class="text-2xl font-bold">Location Management</h2>
        <p class="text-muted-foreground">
          Manage all locations displayed on the map.
        </p>
      </div>

      <LocationEditor />
      <LocationTable />
    </div>
  );
};

export default LocationsView;
