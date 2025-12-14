import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import glsl from "vite-plugin-glsl";

export default defineConfig({
  plugins: [react(), glsl()],
  worker: {
    format: "es",
  },
  resolve: {
    alias: {
      "@core": "/src/core",
      "@rendering": "/src/rendering",
      "@shaders": "/src/rendering/shaders",
      "@utils": "/src/utils",
      "@types": "/src/types",
      "@hooks": "/src/hooks",
    },
  },
});
