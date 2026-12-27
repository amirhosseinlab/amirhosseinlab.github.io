# Amirhossein's Personal Website

A Persian, right-to-left personal website built with **Nuxt 4, Vue 3, and Tailwind CSS 4**. Nuxt renders pages on the server for each request and hydrates them in the browser. The existing appearance, typography, responsive breakpoints, and interactions are preserved.

## Requirements and development

Use npm and a Node.js version matching `package.json`: **22.22.3+ within 22.x, 24.15.0+ within 24.x, or 26+**.

```bash
npm ci
npm run dev
```

Nuxt prints the local development URL (normally `http://localhost:3000`). The install hook runs `nuxt prepare` to generate Nuxt aliases and editor configuration. JavaScript and Vue `<script setup>` remain the project conventions.

## Production SSR

```bash
npm run build
npm run preview
```

`npm run build` creates a Nitro server and its public assets in `.output/`. `npm run preview` runs that build locally. For production on a Node.js host, deploy the **entire `.output/` directory** and run:

```bash
NODE_ENV=production node .output/server/index.mjs
```

`npm start` runs the same command from a checkout containing the production build. Set `PORT` and `HOST` as needed (defaults: `3000` and `0.0.0.0`). A reverse proxy such as Nginx can forward requests to this server.

SSR requires a Node.js, serverless, or edge host that supports Nuxt/Nitro. Uploading `.output/public/` alone will not run SSR. The former GitHub Pages workflow and `.github/` directory have been removed; no deployment provider or automatic publishing is configured.

## Environment and SEO

The default public URL is `https://amirhosseinlab.github.io/`. Set `NUXT_PUBLIC_SITE_URL` to your actual public URL on the new host. This setting controls canonical URLs, Open Graph/Twitter metadata, ProfilePage structured data, `/robots.txt`, and `/sitemap.xml`.

```bash
NUXT_PUBLIC_SITE_URL=https://example.com/ npm run dev

# After building, configure the same variable in your host's runtime environment:
NUXT_PUBLIC_SITE_URL=https://example.com/ npm start
```

For deployment below a subpath, set both variables when building and running:

```bash
NUXT_APP_BASE_URL=/portfolio/ NUXT_PUBLIC_SITE_URL=https://example.com/portfolio/ npm run build
NUXT_APP_BASE_URL=/portfolio/ NUXT_PUBLIC_SITE_URL=https://example.com/portfolio/ npm start
```

The site URL must be an absolute HTTP(S) URL with no credentials, query, or fragment. Its path must match `NUXT_APP_BASE_URL` (default `/`); a trailing slash is normalized. Nuxt reads `.env` during development, build, and preview. The production server requires environment variables supplied by the host; it does not automatically read `.env`. The former `VITE_BASE_PATH` and `SITE_URL` settings are replaced by the Nuxt variables above.

Metadata uses Nuxt's `useSeoMeta` and `useHead`. The home page, biography, and technology list are present in the initial server response, before JavaScript runs. Nitro serves robots.txt and sitemap.xml from `server/routes/`; no custom Vite prerender script is needed.

## Project structure

```text
app/
├── app.vue                  # NuxtLayout and NuxtPage outlets
├── assets/
│   ├── css/
│   │   ├── base.css         # Custom styles, tokens, responsive rules
│   │   └── main.css         # CSS imports and layer order; no Preflight
│   ├── fonts/               # Dastkhat font
│   ├── icons/technologies/  # Local technology logos
│   └── images/              # Portrait assets
├── components/
│   ├── layout/              # Header and shared layout components
│   ├── home/                # Home sections, portrait, projects popover
│   └── ui/                  # Reusable buttons, icons, popovers
├── data/
│   ├── profile.js           # Profile, biography, skills, contact links
│   └── projects.js          # Project entries
├── layouts/default.vue      # Shared header and skip link
└── pages/index.vue           # Route /, page composition and SEO
server/routes/
├── robots.txt.get.js
└── sitemap.xml.get.js
shared/utils/site-url.js      # URL validation shared by app and server
nuxt.config.js                # SSR, HTML language/direction, CSS, runtime config
```

The `@/` and `~/` aliases resolve to `app/`; `~~/` resolves to the repository root, and `#shared/` resolves to `shared/`. Use `#shared/` for imports shared by app and server code. Nuxt handles application entry points, routing, rendering, and hydration. `.nuxt/` and `.output/` are generated and ignored by Git; do not edit or commit them. `jsconfig.json` extends Nuxt's generated configuration.

Keep content in `app/data/profile.js` and `app/data/projects.js`. The About section reads `profile.aboutText` and `profile.skills`; these can later be supplied by a backend. Keep all custom CSS in `app/assets/css/base.css`. Tailwind CSS 4 runs through `@tailwindcss/vite` in `nuxt.config.js`, with the existing omission of Preflight preserved.

Technology logos (except the custom OOP class-diagram symbol) are local SVG assets from [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0). `TechnologyLogo.vue` maps skill names to local images, retaining alt text and native title labels. When adding a skill, add its SVG and mapping too.

## Verification

Run `npm run build` after application, CSS, or configuration changes. Check production HTML for server-rendered content and metadata, and check desktop/mobile rendering, hydration, keyboard focus, hamburger-menu dismissal/resizing, and the projects popover. There are no test or lint scripts configured.

## Nuxt references

- [Nuxt 4 directory structure](https://nuxt.com/docs/4.x/directory-structure)
- [File-based pages](https://nuxt.com/docs/4.x/directory-structure/app/pages) and [layouts](https://nuxt.com/docs/4.x/directory-structure/app/layouts)
- [Universal rendering and hydration](https://nuxt.com/docs/4.x/guide/concepts/rendering)
- [SEO and metadata](https://nuxt.com/docs/4.x/getting-started/seo-meta)
- [Runtime configuration](https://nuxt.com/docs/4.x/guide/going-further/runtime-config)
- [Production deployment](https://nuxt.com/docs/4.x/getting-started/deployment)
- [Tailwind CSS 4 with Nuxt](https://tailwindcss.com/docs/installation/framework-guides/nuxt)
