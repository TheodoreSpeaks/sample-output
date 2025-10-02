import { Component } from "solid-js";
import MapView from "./components/MapView";
import LocationList from "./components/LocationList";
import RisographFilter from "./components/RisographFilter";

const MapViewMain: Component = () => {
  return (
    <div class="space-y-6">
      <RisographFilter />

      <div>
        <h2 class="text-2xl font-bold mb-2">Travel Map</h2>
        <p class="text-muted-foreground mb-6">
          Track your adventures and explore new destinations
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <MapView />
        </div>

        <div class="lg:col-span-1">
          <LocationList />
        </div>
      </div>
    </div>
  );
};

export default MapViewMain;
