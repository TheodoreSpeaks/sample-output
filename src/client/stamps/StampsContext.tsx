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
import { StampsAutosaveService } from "./StampsAutosaveService";
import { StampsUndoRedoService } from "./StampsUndoRedoService";
import type { StampsEvent } from "@shared/types/stampsEvents";
import type { User } from "better-auth";
import { processStampsEventQueue } from "./stampsEventProcessor";
import { stampsApiClient } from "./StampsApiClient";

export interface Stamp {
  id: string;
  user_id: string;
  location_id: string;
  photo_url: string | null;
  visited_at: Date;
  // Location data
  name: string;
  description: string | null;
  address: string | null;
  latitude: number;
  longitude: number;
  category: string | null;
  image_url: string | null;
}

export interface StampsStore {
  // User data
  user: User;

  // Current view
  currentView: "overview" | "stamps" | "settings";

  // UI state
  isLoading: boolean;
  error: string | null;

  // Stamps data
  data: {
    stamps: Stamp[];
    stats: {
      total: number;
      collected: number;
      percentage: number;
    };
  };

  // Selected stamp for detail view
  selectedStampId: string | null;
}

export interface StampsActions {
  setCurrentView: (view: StampsStore["currentView"]) => void;
  // Add your specific actions here
}

interface StampsContextType {
  store: StampsStore;
  actions: StampsActions;
  autosave: StampsAutosaveService;
  undoRedo: StampsUndoRedoService;
  emitEvent: (event: StampsEvent) => void;
}

const StampsContext = createContext<StampsContextType>();

export function StampsProvider(props: {
  children: any;
  initialData: any;
  user: User;
}) {
  const [store, setStore] = createStore<StampsStore>({
    user: props.user,
    currentView: "overview",
    isLoading: false,
    error: null,
    data: props.initialData,
    selectedStampId: null,
  });

  // Initialize services
  const autosave = new StampsAutosaveService();
  const undoRedo = new StampsUndoRedoService();

  const actions: StampsActions = {
    setCurrentView: (view) => setStore("currentView", view),
  };

  const emitEvent = (event: StampsEvent) => {
    // Queue for autosave
    autosave.queueChange(event as any);
    
    // Process locally
    processStampsEventQueue([event], store, setStore);
  };

  // Cleanup on unmount
  onCleanup(() => {
    autosave.destroy();
    undoRedo.clear();
  });

  return (
    <StampsContext.Provider
      value={{ store, actions, autosave, undoRedo, emitEvent }}
    >
      {props.children}
    </StampsContext.Provider>
  );
}

export function useStamps() {
  const context = useContext(StampsContext);
  if (!context) {
    throw new Error("useStamps must be used within a StampsProvider");
  }
  return context;
}