import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import { base } from "./app/data/site.ts";

export default defineConfig({ base, plugins: [reactRouter()] });
