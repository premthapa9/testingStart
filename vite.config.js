import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true, // Allows you to use 'describe', 'it', 'expect' without importing them in every file
    setupFiles: "./src/test/setup.js", // Points to the setup file we are about to create
  },
});
