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

// https://astro.build/config
export default defineConfig({
  site: "https://example.com",
  integrations: [mdx(), sitemap(), svelte()],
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
