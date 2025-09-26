import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

const envBase = process.env.VITE_BASE_PATH;
const basePath = envBase !== undefined ? envBase : "/";

export default defineConfig({
  plugins: [react()],
  base: basePath,
  resolve: {
    alias: {
      "@/abi": fileURLToPath(new URL("./abi", import.meta.url)),
      "@/fhevm": fileURLToPath(new URL("./src/fhevm", import.meta.url)),
      "@/hooks": fileURLToPath(new URL("./src/hooks", import.meta.url)),
      "@/providers": fileURLToPath(new URL("./src/providers", import.meta.url)),
    },
  },
});


