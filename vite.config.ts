import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    fs: {
      // Disable the strict file system check.
      // This is the most direct solution to the "outside of serving allow list"
      // error when it's caused by complex URLs being misinterpreted.
      // This is safe for local development.
      strict: false,
    },
  },
});
