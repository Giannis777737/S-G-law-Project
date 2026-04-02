import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  // Το base πρέπει να έχει τις κάθετους / στην αρχή και στο τέλος
  base: "/S-G-law-Project/", 
  server: {
    host: "0.0.0.0",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Αυτό βοηθάει το GitHub Pages να βρίσκει τα assets
    outDir: "dist",
    assetsDir: "assets",
  }
});
