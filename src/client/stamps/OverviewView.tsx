import { Component } from "solid-js";
import { useStamps } from "./StampsContext";

const OverviewView: Component = () => {
  const { store } = useStamps();

  return (
    <div class="space-y-6">
      <div>
        <h2 class="text-2xl font-bold">Stamps Overview</h2>
        <p class="text-muted-foreground">
          Welcome to your stamps dashboard.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="card p-6">
          <h3 class="text-lg font-semibold mb-2">Sample Metric</h3>
          <p class="text-3xl font-bold">42</p>
          <p class="text-sm text-muted-foreground">Sample description</p>
        </div>
        
        <div class="card p-6">
          <h3 class="text-lg font-semibold mb-2">Another Metric</h3>
          <p class="text-3xl font-bold">128</p>
          <p class="text-sm text-muted-foreground">Another description</p>
        </div>
      </div>

      <div class="card p-6">
        <h3 class="text-lg font-semibold mb-4">Recent Activity</h3>
        <p class="text-muted-foreground">No recent activity to display.</p>
      </div>
    </div>
  );
};

export default OverviewView;