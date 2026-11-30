import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const isDevelopment = mode === "development";

  if (command === "build") {
    const apiUrl = URL.parse(env.VITE_API_URL ?? "");
    if (apiUrl?.protocol !== "https:" || apiUrl.origin !== env.VITE_API_URL) {
      throw new Error(
        "Set VITE_API_URL to the public HTTPS origin of the API (no trailing slash) before building the Mini App.",
      );
    }
  }

  return {
    plugins: [react({ compiler: true }), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
    server: {
      allowedHosts: isDevelopment ? true : undefined,
      port: Number(env.PORT || "3001"),
    },
    build: {
      rollupOptions: {
        onLog(level, log, defaultHandler) {
          if (log.code === "EVAL" && log.id?.includes("node_modules")) return;
          defaultHandler(level, log);
        },
      },
    },
  };
});
