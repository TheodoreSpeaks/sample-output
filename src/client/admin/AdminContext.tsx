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
import { AdminAutosaveService } from "./AdminAutosaveService";
import { AdminUndoRedoService } from "./AdminUndoRedoService";
import type { AdminEvent } from "@shared/types/adminEvents";
import type { User } from "better-auth";
import { processAdminEventQueue } from "./adminEventProcessor";
import { adminApiClient } from "./AdminApiClient";

export interface AdminStore {
  // User data
  user: User;

  // Current view
  currentView: "admin" | "overview" | "settings" | "locations";

  // UI state
  isLoading: boolean;
  error: string | null;

  // Location management
  locations: Array<{
    id: string;
    name: string;
    description: string | null;
    lat: number;
    lng: number;
    address: string | null;
    article_content: string | null;
    image_url: string | null;
    created_at: Date;
  }>;
  editingLocation: {
    id: string;
    name: string;
    description: string | null;
    lat: number;
    lng: number;
    address: string | null;
    article_content: string | null;
    image_url: string | null;
  } | null;
}

export interface AdminActions {
  setCurrentView: (view: AdminStore["currentView"]) => void;
  // Add your specific actions here
}

interface AdminContextType {
  store: AdminStore;
  actions: AdminActions;
  autosave: AdminAutosaveService;
  undoRedo: AdminUndoRedoService;
  emitEvent: (event: AdminEvent) => void;
}

const AdminContext = createContext<AdminContextType>();

export function AdminProvider(props: {
  children: any;
  initialData: any;
  user: User;
}) {
  const [store, setStore] = createStore<AdminStore>({
    user: props.user,
    currentView: "overview",
    isLoading: false,
    error: null,
    locations: props.initialData?.locations || [],
    editingLocation: props.initialData?.editingLocation || null,
  });

  // Initialize services
  const autosave = new AdminAutosaveService();
  const undoRedo = new AdminUndoRedoService();

  const actions: AdminActions = {
    setCurrentView: (view) => setStore("currentView", view),
  };

  const emitEvent = (event: AdminEvent) => {
    // Queue for autosave
    autosave.queueChange(event as any);
    
    // Process locally
    processAdminEventQueue([event], store, setStore);
  };

  // Cleanup on unmount
  onCleanup(() => {
    autosave.destroy();
    undoRedo.clear();
  });

  return (
    <AdminContext.Provider
      value={{ store, actions, autosave, undoRedo, emitEvent }}
    >
      {props.children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within a AdminProvider");
  }
  return context;
}