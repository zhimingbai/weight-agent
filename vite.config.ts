import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import vueDevTools from "vite-plugin-vue-devtools";
import oxlint from "vite-plugin-oxlint";

export default defineConfig({
  base: "/weight-agent/",
  plugins: [vue(), tailwindcss(), vueDevTools(), oxlint()],
});
