import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Global Parcel Route - dev server on a dedicated port to avoid clashing with other local projects.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5360,
    open: true,
    // Forward API calls to the Node backend during local development.
    proxy: {
      "/api": {
        target: "http://localhost:4360",
        changeOrigin: true,
      },
    },
  },
  preview: {
    port: 5360,
  },
});
