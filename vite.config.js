import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Allow access from origin https://react-basics-ha93.onrender.com
  server: {
    cors: {
      origin: "https://react-basics-ha93.onrender.com",
    },
  },
});
