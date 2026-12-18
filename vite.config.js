import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const API_URL = env.VITE_API_URL || "http://10.20.88.7:3001";

  console.log("API TARGET:", API_URL);

  return {
    plugins: [react(), tailwindcss()],

    build: {
      outDir: path.resolve(__dirname, "../26. cctv-sqlite/client-dist"),
      emptyOutDir: true,
    },

    server: {
      host: "0.0.0.0",
      proxy: {
        "/api": {
          target: API_URL,
          changeOrigin: true,
        },
      },
    },
  };
});
