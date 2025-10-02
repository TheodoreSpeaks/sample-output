import { Component, Show } from "solid-js";
import { useLocation } from "../LocationContext";

const ArticleContent: Component = () => {
  const { store } = useLocation();

  return (
    <Show when={store.data?.location?.article_content}>
      <div class="rounded-lg border-4 border-black bg-gradient-to-br from-yellow-50 to-orange-50 p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div class="mb-4 flex items-center gap-3">
          <div class="h-1 w-12 bg-black rounded-full"></div>
          <h2 class="text-2xl font-black uppercase tracking-tight text-black">
            Historical Information
          </h2>
          <div class="h-1 flex-1 bg-black rounded-full"></div>
        </div>

        <div
          class="prose prose-lg max-w-none font-medium text-gray-900 leading-relaxed"
          style={{
            "column-count": "1",
            "text-align": "justify",
            "hyphens": "auto",
          }}
        >
          <div class="whitespace-pre-wrap border-l-4 border-r-4 border-black px-6 py-4 bg-white/50 rounded">
            {store.data.location.article_content}
          </div>
        </div>

        <div class="mt-6 flex gap-2">
          <div class="h-3 w-3 bg-red-500 border-2 border-black rounded-full"></div>
          <div class="h-3 w-3 bg-blue-500 border-2 border-black rounded-full"></div>
          <div class="h-3 w-3 bg-green-500 border-2 border-black rounded-full"></div>
        </div>
      </div>
    </Show>
  );
};

export default ArticleContent;
