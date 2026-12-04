import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Global Parcel Route - dev server on a dedicated port to avoid clashing with other local projects.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5360,
    open: true,
  },
  preview: {
    port: 5360,
  },
});
