import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative base so the built dist/ works when the recipient opens
  // dist/index.html directly via file:// (no web server needed).
  base: "./",
  server: {
    port: 5173,
    strictPort: false,
  },
});
