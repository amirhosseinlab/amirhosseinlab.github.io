# Project Guidelines

## Project and commands

- This is a Persian, right-to-left personal website using Nuxt 4, Vue 3, and Tailwind CSS 4 with universal rendering (SSR).
- Use npm and keep `package-lock.json` in sync when dependencies change. Node.js requirements are defined in `package.json`.
- Use `npm run dev` for local development, `npm run build` for production validation, `npm run preview` to inspect the built site, and `npm start` to run the production Node server.
- Edit source files; do not manually edit generated files in `.nuxt/` or `.output/`, or dependencies in `node_modules/`.

## File organization

- Follow Nuxt 4 conventions: keep routes and page composition in `app/pages/`, page shells in `app/layouts/`, and the root outlet in `app/app.vue` using `NuxtLayout` and `NuxtPage`.
- Keep layout components in `app/components/layout/`, home-page sections in `app/components/home/`, and reusable UI in `app/components/ui/`.
- Keep server endpoints in root `server/routes/` (or `server/api/` for `/api` endpoints), and code shared between server and app in root `shared/`. Import shared code with the Nuxt `#shared/` alias so it resolves consistently in development and production.
- Keep profile content and project entries in `app/data/profile.js` and `app/data/projects.js` instead of duplicating them in templates.
- Reuse local assets from `app/assets/` and the existing `@/` alias for imports from `app/`.

## Nuxt, Vue, and reusable UI

- Follow the existing Composition API and `<script setup>` conventions. Use JavaScript unless a task requires changing the project's language setup.
- Reuse `BaseButton`, `BasePopover`, and `AppIcon` where appropriate. Extend these components when needed instead of duplicating their behavior.
- Extract components for buttons and repeated UI patterns when it improves clarity. Keep props and abstractions simple; do not split every small piece of markup into a component.
- Use stable keys for rendered lists and clean up event listeners when components unmount.
- Prefer existing Nuxt, Vue, and browser capabilities before adding a dependency. Explicit component imports are supported; Nuxt auto-imported nested components include their directory prefix.
- Keep SSR enabled. Access browser globals only in client lifecycle hooks or event handlers, and keep initial server and client output consistent for hydration. Avoid shared mutable request state at module scope.
- Use Nuxt `useSeoMeta` and `useHead` for metadata, and `runtimeConfig` for environment settings. Keep canonical URLs, social images, structured data, robots.txt, and sitemap.xml consistent with `NUXT_PUBLIC_SITE_URL` and `NUXT_APP_BASE_URL`.
- Configure Nuxt in `nuxt.config.js`; use the existing Tailwind CSS 4 Vite plugin there instead of adding a Tailwind 3 module or a separate Vite entry point. Production SSR deployment requires a server-capable host; do not restore GitHub Pages workflows.

## Styling

- Prefer Tailwind utility classes wherever practical. Use shared CSS when it improves clarity or expresses styling that utilities do not handle well.
- Keep all custom styles, design tokens, and responsive rules in `app/assets/css/base.css`. Do not add component-specific stylesheets, Vue `<style>` blocks, or inline styles.
- Keep `app/assets/css/main.css` as the CSS import entry point and layer declaration only.
- Use current CSS features and Tailwind CSS 4 syntax. Do not introduce deprecated styling features, directives, or utilities.
- Reuse existing theme tokens for colors, spacing, typography, and motion. Add a shared token when a new repeated value is needed.
- Reuse the `tablet`, `mobile`, and `compact` variants defined in `base.css`. Avoid duplicating their breakpoint values in JavaScript.
- Write complete Tailwind class names in templates or explicit class maps so the build can detect them; do not assemble utility names from string fragments.
- Preserve the intentional omission of Tailwind Preflight unless a requested change requires revisiting the global reset.

## Readability and accessibility

- Write comments only when they explain something necessary or non-obvious. Avoid redundant comments.
- Keep CSS and HTML, including Vue templates, readable with two-space indentation, clear grouping, and multiline markup where helpful. Follow existing JavaScript formatting.
- Preserve Persian text and RTL layout. Mark LTR content explicitly when needed, such as usernames or code.
- Use links for navigation and buttons for actions. Give icon-only controls accessible names and keep visible keyboard focus indicators.
- Preserve keyboard behavior, focus restoration, Escape dismissal, and accurate ARIA state for menus and popovers. Respect reduced-motion preferences.
- On mobile, keep login and registration inside the hamburger menu; keep them visible in the desktop navigation.

## Scope and verification

- Keep changes focused on the request and preserve existing user edits. Avoid unrelated refactors or content changes.
- Run `npm run build` after changes to application code, styles, or build configuration. Documentation-only changes do not require a build.
- For UI changes, check the affected behavior at mobile and desktop widths, including keyboard interaction when relevant. For navigation changes, check opening, dismissal, focus, and resizing across the mobile breakpoint.
- There are currently no test or lint scripts in `package.json`. Do not claim those checks passed. Add automated tests when behavior warrants them; avoid tests that merely repeat markup or trivial implementation details.
- Update relevant documentation when commands, file organization, or project conventions change.
- In the final response, summarize what changed, what was verified, and any checks that could not be completed.
