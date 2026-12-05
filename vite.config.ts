import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Static (GitHub Pages) build: no Nitro server, SPA shell served from /hazzatunportfolio/.
export default defineConfig({
  nitro: false,
  vite: {
    base: "/hazzatunportfolio/",
  },
  tanstackStart: {
    spa: { enabled: true },
  },
});
