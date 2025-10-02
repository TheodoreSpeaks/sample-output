import { Component, onMount, onCleanup, createEffect } from "solid-js";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useMap } from "../MapContext";

const MapView: Component = () => {
  const { store } = useMap();
  let mapContainer: HTMLDivElement | undefined;
  let map: L.Map | undefined;
  let markersLayer: L.LayerGroup | undefined;

  onMount(() => {
    if (!mapContainer) return;

    // Initialize the map centered on a default location
    map = L.map(mapContainer, {
      zoomControl: true,
      attributionControl: true,
    }).setView([40.7128, -74.0060], 10);

    // Add base tile layer with risograph-inspired styling
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    // Create a layer group for markers
    markersLayer = L.layerGroup().addTo(map);

    // Fix for default marker icon in webpack/vite
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
      iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
      shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    });
  });

  // Update markers when locations change
  createEffect(() => {
    if (!map || !markersLayer) return;

    // Clear existing markers
    markersLayer.clearLayers();

    // Add markers for each location
    const locations = store.locations;
    if (locations.length > 0) {
      locations.forEach((location) => {
        const marker = L.marker([location.lat, location.lng]);

        // Add popup with location info
        marker.bindPopup(`
          <div class="p-2">
            <h3 class="font-semibold text-lg">${location.name}</h3>
            ${location.description ? `<p class="text-sm text-gray-600 mt-1">${location.description}</p>` : ""}
            ${location.isVisited ? '<span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded mt-2 inline-block">Visited ✓</span>' : ""}
          </div>
        `);

        marker.addTo(markersLayer!);
      });

      // Fit map to show all markers
      const bounds = L.latLngBounds(locations.map(loc => [loc.lat, loc.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  });

  onCleanup(() => {
    if (map) {
      map.remove();
    }
  });

  return (
    <div
      ref={mapContainer}
      class="w-full h-[600px] rounded-lg shadow-lg border-2 border-gray-200"
      style={{
        "z-index": "1",
      }}
    />
  );
};

export default MapView;
