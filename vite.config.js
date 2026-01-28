import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "routes.js": path.resolve(__dirname, "src/routes.js"),
      assets: path.resolve(__dirname, "src/assets"),
      components: path.resolve(__dirname, "src/components"),
      layouts: path.resolve(__dirname, "src/layouts"),
      views: path.resolve(__dirname, "src/views"),
      variables: path.resolve(__dirname, "src/variables"),
      utils: path.resolve(__dirname, "src/utils"),
    },
  },
});
