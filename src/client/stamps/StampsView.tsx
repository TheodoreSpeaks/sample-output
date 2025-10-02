import { Component, For, Show, createMemo } from "solid-js";
import { useStamps } from "./StampsContext";

const StampCard: Component<{ stamp: any }> = (props) => {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div class="relative bg-gradient-to-br from-orange-50 to-pink-50 rounded-lg p-6 border-4 border-blue-900 shadow-[8px_8px_0px_0px_rgba(30,58,138,1)] transition-all hover:shadow-[12px_12px_0px_0px_rgba(30,58,138,1)] hover:-translate-y-1">
      <Show when={props.stamp.photo_url}>
        <div class="mb-4 rounded-md overflow-hidden border-2 border-blue-900">
          <img
            src={props.stamp.photo_url}
            alt={props.stamp.name}
            class="w-full h-48 object-cover"
            style={{
              filter: "contrast(1.1) saturate(1.2)",
            }}
          />
        </div>
      </Show>

      <div class="space-y-2">
        <h3 class="text-xl font-bold text-blue-900" style={{ "font-family": "monospace" }}>
          {props.stamp.name}
        </h3>

        <Show when={props.stamp.description}>
          <p class="text-sm text-gray-700 line-clamp-2">{props.stamp.description}</p>
        </Show>

        <Show when={props.stamp.address}>
          <p class="text-xs text-gray-600 flex items-start gap-1">
            <span class="text-orange-600">📍</span>
            <span class="line-clamp-2">{props.stamp.address}</span>
          </p>
        </Show>

        <div class="pt-2 mt-2 border-t-2 border-dashed border-blue-300">
          <p class="text-xs text-blue-800 font-semibold">
            Visited: {formatDate(props.stamp.visited_at)}
          </p>
        </div>
      </div>

      {/* Stamp corner decoration */}
      <div class="absolute top-2 right-2 w-8 h-8 bg-red-500 rounded-full border-2 border-blue-900 flex items-center justify-center text-white text-xs font-bold shadow-md">
        ✓
      </div>
    </div>
  );
};

const ProgressTracker: Component<{ total: number; collected: number }> = (props) => {
  const percentage = createMemo(() => {
    if (props.total === 0) return 0;
    return Math.round((props.collected / props.total) * 100);
  });

  return (
    <div class="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 border-4 border-blue-900 shadow-[8px_8px_0px_0px_rgba(30,58,138,1)] mb-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-2xl font-bold text-blue-900" style={{ "font-family": "monospace" }}>
          🎫 Stamp Collection
        </h2>
        <div class="text-right">
          <p class="text-3xl font-bold text-orange-600">
            {props.collected} / {props.total}
          </p>
          <p class="text-sm text-gray-600">stamps collected</p>
        </div>
      </div>

      <div class="relative w-full h-8 bg-white border-4 border-blue-900 rounded-full overflow-hidden">
        <div
          class="h-full bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 transition-all duration-500 ease-out flex items-center justify-end pr-2"
          style={{ width: `${percentage()}%` }}
        >
          <Show when={percentage() > 10}>
            <span class="text-xs font-bold text-white drop-shadow-md">
              {percentage()}%
            </span>
          </Show>
        </div>
      </div>

      <Show when={props.collected === props.total && props.total > 0}>
        <div class="mt-4 text-center">
          <p class="text-lg font-bold text-green-700 animate-pulse">
            🎉 Collection Complete! 🎉
          </p>
        </div>
      </Show>
    </div>
  );
};

const StampGrid: Component<{ stamps: any[] }> = (props) => {
  return (
    <Show
      when={props.stamps.length > 0}
      fallback={
        <div class="text-center py-12">
          <div class="inline-block bg-gray-100 rounded-lg p-8 border-4 border-dashed border-gray-300">
            <p class="text-xl text-gray-500 mb-2">📭 No stamps collected yet</p>
            <p class="text-sm text-gray-400">
              Visit locations to collect your first stamp!
            </p>
          </div>
        </div>
      }
    >
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <For each={props.stamps}>{(stamp) => <StampCard stamp={stamp} />}</For>
      </div>
    </Show>
  );
};

const StampsView: Component = () => {
  const { store } = useStamps();

  const stamps = createMemo(() => store.data?.stamps || []);
  const stats = createMemo(() => store.data?.stats || { total: 0, collected: 0, percentage: 0 });

  return (
    <div class="space-y-6">
      <ProgressTracker total={stats().total} collected={stats().collected} />
      <StampGrid stamps={stamps()} />
    </div>
  );
};

export default StampsView;
