import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig(({ mode }) => ({
  server: {
    host: "0.0.0.0",
    port: 5000,
    allowedHosts: ["277dad2e-4f9b-409c-a4b7-926764129ba1-00-24wq5v4tocatq.kirk.replit.dev"],
    proxy: {
      '/api/sheets': {
        target: 'https://docs.google.com',
        changeOrigin: true,
        rewrite: (path) => {
          return path.replace(/^\/api\/sheets/, '/spreadsheets/d/14FDsYZn38YDoQuqSABMejH53nCRaM5i75oSQJ9u6dcE/export?format=csv');
        },
      },
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
