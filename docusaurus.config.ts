import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import type { PrismTheme } from "prism-react-renderer";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// GitHub Pages project site: https://open-mt2.github.io/docs/
// If you attach a custom domain, change `url` to the domain and `baseUrl` to "/".
// Defaults match the upstream project site; override via env for a different host
// (for example the Cloudflare Pages preview).
const siteUrl = process.env.SITE_URL || "https://open-mt2.github.io";
const baseUrl = process.env.BASE_URL || "/docs/";

// Syntax palette derived from the charcoal mountain dusk tokens.
const openmt2CodeTheme: PrismTheme = {
  plain: {
    color: "#F5EDE4",
    backgroundColor: "#1C1718",
  },
  styles: [
    {
      types: ["comment", "prolog", "doctype", "cdata"],
      style: { color: "#997F7B", fontStyle: "italic" },
    },
    { types: ["punctuation"], style: { color: "#C1ACA8" } },
    { types: ["namespace"], style: { opacity: 0.7 } },
    {
      types: ["property", "tag", "constant", "symbol", "deleted"],
      style: { color: "#FF8F8F" },
    },
    { types: ["boolean", "number"], style: { color: "#E0A36A" } },
    {
      types: ["selector", "attr-name", "string", "char", "builtin", "inserted"],
      style: { color: "#E8C4A0" },
    },
    {
      types: ["operator", "entity", "url", "variable"],
      style: { color: "#FF6B6B" },
    },
    {
      types: ["atrule", "attr-value", "function", "class-name"],
      style: { color: "#F5EDE4" },
    },
    { types: ["keyword"], style: { color: "#FF6B6B", fontWeight: "600" } },
    { types: ["regex", "important"], style: { color: "#E0A36A" } },
    { types: ["important", "bold"], style: { fontWeight: "700" } },
    { types: ["italic"], style: { fontStyle: "italic" } },
  ],
};

const config: Config = {
  title: "OpenMT2",
  tagline:
    "Documentation, guides, and reference material for the OpenMT2 project.",
  favicon: "img/favicon.svg",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  url: siteUrl,
  baseUrl,

  organizationName: "open-mt2",
  projectName: "docs",

  onBrokenLinks: "throw",
  onBrokenAnchors: "warn",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  // Self-hosted web fonts (Geist, Source Serif 4, JetBrains Mono) live in
  // static/fonts; their @font-face rules are relative, so the stylesheet link
  // is built from the configured baseUrl.
  headTags: [
    {
      tagName: "link",
      attributes: {
        rel: "stylesheet",
        href: `${baseUrl}fonts/fonts.css`,
      },
    },
  ],

  plugins: [
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "client",
        path: "projects/client/docs",
        routeBasePath: "client",
        sidebarPath: "./projects/client/sidebars.ts",
      },
    ],
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "server",
        path: "projects/server/docs",
        routeBasePath: "server",
        sidebarPath: "./projects/server/sidebars.ts",
      },
    ],
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "neoeter",
        path: "projects/neoeter/docs",
        routeBasePath: "neoeter",
        sidebarPath: "./projects/neoeter/sidebars.ts",
      },
    ],
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "neoeter-python",
        path: "projects/neoeter-python/docs",
        routeBasePath: "neoeter-python",
        sidebarPath: "./projects/neoeter-python/sidebars.ts",
      },
    ],
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "other-projects",
        path: "projects/other-projects/docs",
        routeBasePath: "other-projects",
        sidebarPath: "./projects/other-projects/sidebars.ts",
      },
    ],
  ],

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          routeBasePath: "guide",
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // The design is a single dark theme (charcoal mountain dusk).
    colorMode: {
      defaultMode: "dark",
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    image: "img/og-image.jpg",
    metadata: [
      {
        name: "keywords",
        content:
          "OpenMT2, Metin2, open source, game client, game engine, Neoeter, documentation",
      },
    ],
    // The header and footer are swizzled (src/theme/Navbar, src/theme/Footer)
    // and read their links from src/config/navigation.ts.
    navbar: {
      title: "OpenMT2",
      hideOnScroll: false,
    },
    prism: {
      theme: openmt2CodeTheme,
      darkTheme: openmt2CodeTheme,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
