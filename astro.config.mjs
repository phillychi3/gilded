// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import remarkGithubAdmonitionsToDirectives from "remark-github-admonitions-to-directives";
import remarkMath from "remark-math";
import remarkDirective from "remark-directive";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import svelte from "@astrojs/svelte";
import { remarkAdmonition } from "./src/plugins/remark-admonition.mjs";
import { remarkImageLayouts } from "./src/plugins/remark-image-layouts.mjs";
import { rehypeLightGallery } from "./src/plugins/rehype-lightgallery.mjs";
import { remarkReadingTime } from "./src/plugins/remark-reading-time.mjs";

import expressiveCode from "astro-expressive-code";

// https://astro.build/config
export default defineConfig({
  site: "https://blog.cloudowo.com",
  integrations: [
    expressiveCode({
      themes: ["ayu-dark", "one-light"],
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) =>
        theme.type === "dark"
          ? ":root:not([data-theme='light'])"
          : ":root[data-theme='light']",
      styleOverrides: {
        borderColor: ({ theme }) =>
          theme.type === "dark"
            ? "rgba(212, 175, 55, 0.2)"
            : "rgba(212, 175, 55, 0.3)",
        borderRadius: "10px",
        frames: {
          editorActiveTabIndicatorTopColor: "#d4af37",
          tooltipSuccessBackground: "#d4af37",
          tooltipSuccessForeground: "#000",
        },
      },
    }),
    mdx(),
    sitemap(),
    svelte(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [
      remarkMath,
      remarkDirective,
      remarkGithubAdmonitionsToDirectives,
      remarkImageLayouts,
      remarkAdmonition,
      remarkReadingTime,
    ],
    rehypePlugins: [rehypeKatex, rehypeSlug, rehypeLightGallery],
  },
});
