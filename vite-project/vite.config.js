import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  // 🔑 yahin env load hoti hai
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],
    server: {
      host: true,
      proxy: {
        "/api": {
          target: env.VITE_API_URL, // ✅ NOW DEFINED
          changeOrigin: true,
        },
      },
    },
  };
});
