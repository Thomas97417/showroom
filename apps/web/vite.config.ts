import { paraglideVitePlugin } from "@inlang/paraglide-js";
import { appConfig } from "@my-better-t-app/config/app";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { brandAssets } from "./plugins/brand-assets.ts";

export default defineConfig({
  plugins: [
    paraglideVitePlugin({ project: "./project.inlang" }),
    brandAssets(),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
  ],
  resolve: { tsconfigPaths: true },
  environments: {
    client: {
      build: {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                { name: "react", test: /node_modules\/(react|react-dom|scheduler)\// },
                { name: "three-core", test: /node_modules\/three\/build\/three\.core\.js$/ },
                { name: "three-webgl", test: /node_modules\/three\/build\/three\.module\.js$/ },
                {
                  name: "data",
                  test: /node_modules\/(convex|@convex-dev|better-auth|@better-auth)\//,
                },
                {
                  name: "router",
                  test: /node_modules\/@tanstack\/(react-router|router-core|history)\//,
                },
              ],
            },
          },
        },
      },
    },
  },
  server: {
    port: appConfig.devPort,
  },
  ssr: {
    noExternal: ["@convex-dev/better-auth"],
  },
});
