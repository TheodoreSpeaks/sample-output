import {
  createContext,
  useContext,
  type ParentComponent,
  createMemo,
  onCleanup,
  createSignal,
  createEffect,
  on,
} from "solid-js";
import { createStore, type SetStoreFunction } from "solid-js/store";
import { MapAutosaveService } from "./MapAutosaveService";
import { MapUndoRedoService } from "./MapUndoRedoService";
import type { MapEvent } from "@shared/types/mapEvents";
import type { User } from "better-auth";
import { processMapEventQueue } from "./mapEventProcessor";
import { mapApiClient } from "./MapApiClient";

export interface Location {
  id: string;
  name: string;
  description: string | null;
  lat: number;
  lng: number;
  address: string | null;
  created_at: Date;
  article_content: string | null;
  image_url: string | null;
  isVisited?: boolean;
  visitedAt?: Date;
}

export interface MapStore {
  // User data
  user: User;

  // Current view
  currentView: "map" | "overview" | "settings";

  // UI state
  isLoading: boolean;
  error: string | null;

  // Locations data
  locations: Location[];
  selectedLocationId: string | null;
}

export interface MapActions {
  setCurrentView: (view: MapStore["currentView"]) => void;
  setSelectedLocation: (locationId: string | null) => void;
}

interface MapContextType {
  store: MapStore;
  actions: MapActions;
  autosave: MapAutosaveService;
  undoRedo: MapUndoRedoService;
  emitEvent: (event: MapEvent) => void;
}

const MapContext = createContext<MapContextType>();

export function MapProvider(props: {
  children: any;
  initialData: any;
  user: User;
}) {
  const [store, setStore] = createStore<MapStore>({
    user: props.user,
    currentView: "map",
    isLoading: false,
    error: null,
    locations: props.initialData?.locations || [],
    selectedLocationId: null,
  });

  // Initialize services
  const autosave = new MapAutosaveService();
  const undoRedo = new MapUndoRedoService();

  const actions: MapActions = {
    setCurrentView: (view) => setStore("currentView", view),
    setSelectedLocation: (locationId) => setStore("selectedLocationId", locationId),
  };

  const emitEvent = (event: MapEvent) => {
    // Queue for autosave
    autosave.queueChange(event as any);
    
    // Process locally
    processMapEventQueue([event], store, setStore);
  };

  // Cleanup on unmount
  onCleanup(() => {
    autosave.destroy();
    undoRedo.clear();
  });

  return (
    <MapContext.Provider
      value={{ store, actions, autosave, undoRedo, emitEvent }}
    >
      {props.children}
    </MapContext.Provider>
  );
}

export function useMap() {
  const context = useContext(MapContext);
  if (!context) {
    throw new Error("useMap must be used within a MapProvider");
  }
  return context;
}