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
import { LocationAutosaveService } from "./LocationAutosaveService";
import { LocationUndoRedoService } from "./LocationUndoRedoService";
import type { LocationEvent } from "@shared/types/locationEvents";
import type { User } from "better-auth";
import { processLocationEventQueue } from "./locationEventProcessor";
import { locationApiClient } from "./LocationApiClient";

export interface LocationStore {
  // User data
  user: User;

  // Current view
  currentView: "location" | "overview" | "settings";

  // UI state
  isLoading: boolean;
  error: string | null;

  // Add your specific store properties here
  data: any;
}

export interface LocationActions {
  setCurrentView: (view: LocationStore["currentView"]) => void;
  // Add your specific actions here
}

interface LocationContextType {
  store: LocationStore;
  actions: LocationActions;
  autosave: LocationAutosaveService;
  undoRedo: LocationUndoRedoService;
  emitEvent: (event: LocationEvent) => void;
}

const LocationContext = createContext<LocationContextType>();

export function LocationProvider(props: {
  children: any;
  initialData: any;
  user: User;
  locationId: string;
}) {
  const [store, setStore] = createStore<LocationStore>({
    user: props.user,
    currentView: "overview",
    isLoading: false,
    error: null,
    data: props.initialData,
  });

  // Initialize services
  const autosave = new LocationAutosaveService(props.locationId);
  const undoRedo = new LocationUndoRedoService();

  const actions: LocationActions = {
    setCurrentView: (view) => setStore("currentView", view),
  };

  const emitEvent = (event: LocationEvent) => {
    // Queue for autosave
    autosave.queueChange(event as any);
    
    // Process locally
    processLocationEventQueue([event], store, setStore);
  };

  // Cleanup on unmount
  onCleanup(() => {
    autosave.destroy();
    undoRedo.clear();
  });

  return (
    <LocationContext.Provider
      value={{ store, actions, autosave, undoRedo, emitEvent }}
    >
      {props.children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error("useLocation must be used within a LocationProvider");
  }
  return context;
}