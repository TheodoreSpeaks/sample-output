import {
  For,
  Show,
  Switch,
  Match,
  createResource,
} from "solid-js";
import { createAuthClient } from "better-auth/solid";
import { MapProvider, useMap } from "./MapContext";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "~/components/ui/sidebar";
import { Flex } from "~/components/ui/flex";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import { Skeleton } from "~/components/ui/skeleton";
import { Avatar, AvatarFallback } from "~/components/ui/avatar";
import { Icon } from "solid-heroicons";
import { buildingStorefront } from "solid-heroicons/solid";
import { arrowRightOnRectangle } from "solid-heroicons/outline";
import OverviewView from "./OverviewView";
import SettingsView from "./SettingsView";
import MapViewMain from "./MapViewMain";
import { mapApiClient } from "./MapApiClient";

const authClient = createAuthClient({
  baseURL: window.location.origin,
});

function MapSkeleton() {
  return (
    <div class="min-h-screen font-manrope">
      <SidebarProvider defaultOpen={true}>
        <Sidebar side="left" variant="sidebar" collapsible="offcanvas">
          <SidebarHeader class="p-4">
            <Flex alignItems="center" justifyContent="start" class="gap-3">
              <Skeleton class="w-8 h-8 rounded" />
              <div>
                <Skeleton class="h-5 w-24 mb-1" />
                <Skeleton class="h-3 w-20" />
              </div>
            </Flex>
          </SidebarHeader>
          <SidebarContent class="flex-1 p-2">
            <SidebarMenu>
              <Skeleton class="h-8 w-full mx-2 mb-1" />
              <Skeleton class="h-8 w-full mx-2 mb-1" />
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter class="border-t p-4">
            <Skeleton class="h-12 w-full" />
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header class="flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger class="-ml-1" />
            <Separator orientation="vertical" class="mr-2 h-4" />
            <Skeleton class="h-4 w-32" />
          </header>
          <div class="p-6">
            <Skeleton class="h-64 w-full" />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

function MapContent() {
  const map = useMap();
  const { store, actions } = map;
  
  const session = authClient.useSession();

  const logout = async () => {
    try {
      await authClient.signOut();
      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const sidebarItems = [
    { id: "map", label: "Map" },
    { id: "overview", label: "Overview" },
    { id: "settings", label: "Settings" },
  ] as const;

  return (
    <div class="min-h-screen font-manrope">
      <SidebarProvider defaultOpen={true}>
        <Sidebar side="left" variant="sidebar" collapsible="offcanvas">
          <SidebarHeader class="p-4">
            <Show when={store.user}>
              <Flex alignItems="center" justifyContent="start" class="gap-3">
                <Icon path={buildingStorefront} class="w-8 h-8 text-primary" />
                <div>
                  <h2 class="text-lg font-semibold">Map</h2>
                  <p class="text-xs text-muted-foreground">Dashboard</p>
                </div>
              </Flex>
            </Show>
          </SidebarHeader>

          <SidebarContent class="flex-1 p-2">
            <SidebarMenu>
              <Show when={session() && !session().isPending}>
                <For each={sidebarItems}>
                  {(item) => (
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        isActive={store.currentView === item.id}
                        onClick={() => actions.setCurrentView(item.id)}
                        class="w-full"
                      >
                        {item.label}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )}
                </For>
              </Show>
            </SidebarMenu>
          </SidebarContent>

          <SidebarFooter class="border-t p-4">
            <Show when={session() && !session().isPending}>
              <Flex alignItems="center" justifyContent="between" class="gap-3">
                <Flex
                  alignItems="center"
                  justifyContent="start"
                  class="gap-3 flex-1 min-w-0"
                >
                  <Avatar class="w-8 h-8 flex-shrink-0">
                    <AvatarFallback class="text-xs">
                      {session()?.data?.user?.name?.[0]?.toUpperCase() ||
                        session()?.data?.user?.email?.[0]?.toUpperCase() ||
                        "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div class="space-y-1 min-w-0 flex-1">
                    <p class="text-sm font-medium leading-none truncate">
                      {session()?.data?.user?.name || "User"}
                    </p>
                    <p class="text-xs text-muted-foreground truncate">
                      {session()?.data?.user?.email}
                    </p>
                  </div>
                </Flex>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  class="h-8 w-8 p-0 text-muted-foreground hover:text-foreground flex-shrink-0"
                >
                  <Icon path={arrowRightOnRectangle} class="h-4 w-4" />
                </Button>
              </Flex>
            </Show>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <header class="flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger class="-ml-1" />
            <Separator orientation="vertical" class="mr-2 h-4" />
            <Show when={session() && !session().isPending}>
              <Flex alignItems="center" justifyContent="start" class="gap-2">
                <span class="text-sm text-muted-foreground">Map</span>
                <span class="text-sm text-muted-foreground">/</span>
                <h1 class="text-sm font-semibold capitalize">
                  {store.currentView}
                </h1>
              </Flex>
            </Show>
          </header>

          <div class="p-6">
            <Show when={!store.isLoading}>
              <Switch fallback={<MapViewMain />}>
                <Match when={store.currentView === "map"}>
                  <MapViewMain />
                </Match>
                <Match when={store.currentView === "overview"}>
                  <OverviewView />
                </Match>
                <Match when={store.currentView === "settings"}>
                  <SettingsView />
                </Match>
              </Switch>
            </Show>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

export default function Map() {
  // Load dashboard data using createResource
  const [mapData] = createResource(async () => {
    try {
      const data = await mapApiClient.loadMap();
      console.log("Map data:", data);
      return data;
    } catch (error) {
      console.error("Failed to load map:", error);
      throw error;
    }
  });

  const session = authClient.useSession();

  return (
    <Show
      when={session() && !session().isPending && !mapData.loading}
      fallback={<MapSkeleton />}
    >
      <Show
        when={session().data?.user}
        fallback={
          <div>
            {(() => {
              window.location.href = `/login/?redirect=${window.location.pathname}${window.location.search}`;
              return "Redirecting...";
            })()}
          </div>
        }
      >
        <MapProvider
          initialData={mapData()!}
          user={session()!.data!.user!}
        >
          <MapContent />
        </MapProvider>
      </Show>
    </Show>
  );
}