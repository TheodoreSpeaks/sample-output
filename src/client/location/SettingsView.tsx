import { Component } from "solid-js";
import { useLocation } from "./LocationContext";
import { Button } from "~/components/ui/button";

const SettingsView: Component = () => {
  const { store, actions } = useLocation();

  return (
    <div class="space-y-6">
      <div>
        <h2 class="text-2xl font-bold">Location Settings</h2>
        <p class="text-muted-foreground">
          Configure your location preferences.
        </p>
      </div>

      <div class="card p-6 space-y-4">
        <h3 class="text-lg font-semibold">General Settings</h3>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-1">Sample Setting</label>
            <input
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter value..."
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Another Setting</label>
            <input
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter another value..."
            />
          </div>
        </div>

        <Button>Save Settings</Button>
      </div>
    </div>
  );
};

export default SettingsView;