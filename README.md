# [TanSta](https://github.com/sap471/tansta)

A full-stack starter template for 🏝️ TanStack Start with authentication, database, and theming out of the box.

- [React 19](https://react.dev)
- TanStack [Start](https://tanstack.com/start/latest) + [Router](https://tanstack.com/router/latest) + [Query](https://tanstack.com/query/latest)
- [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) (new-york style)
- [Vite 7](https://vite.dev/) + [Nitro v3](https://v3.nitro.build/)
- [Drizzle ORM](https://orm.drizzle.team/) + PostgreSQL
- [Better Auth](https://www.better-auth.com/) (email/password + GitHub OAuth)
- [React Hook Form](https://react-hook-form.com/) + [Zod v4](https://zod.dev/)
- [Biome](https://biomejs.dev/) (linting + formatting)

## Getting Started

1. Clone this repository:

   ```bash
   git clone https://github.com/sap471/tansta.git myapp
   cd myapp
   ```

2. Install dependencies:

   ```bash
   bun install
   ```

3. Create a `.env` file based on [`.env.example`](./.env.example):

   ```bash
   cp .env.example .env
   ```

   Then fill in the required values (`BETTER_AUTH_SECRET`, database credentials, and optionally GitHub OAuth keys).

4. Push the schema to your database with drizzle-kit:

   ```bash
   bunx drizzle-kit push
   ```

   https://orm.drizzle.team/docs/migrations

5. Run the development server:

   ```bash
   bun dev
   ```

   The development server should now be running at [http://localhost:3000](http://localhost:3000).

## Scripts

We use **bun** as the package manager.

| Script | Description |
|---|---|
| `bun dev` | Start the development server |
| `bun run build` | Build for production |
| `bun run preview` | Preview the production build |
| `bun start` | Run the production server (`node .output/server/index.mjs`) |
| `bun run lint` | Run Biome linter with auto-fix |
| `bun run format` | Run Biome formatter with auto-fix |

## Project Structure

```
src/
├── components/ui/         # shadcn/ui primitives (auto-generated, do not edit)
├── components/custom/     # Custom reusable components
├── components/            # App-level shared components (error boundary, not-found)
├── constants/             # App-wide constants (e.g. sidebar navigation config)
├── db/                    # Drizzle ORM: database client and schema
├── env/                   # Type-safe environment variable validation (client + server)
├── features/              # Feature modules organized per feature (auth, dashboard, theme)
├── hooks/                 # Custom React hooks
├── integrations/          # Third-party integrations (e.g. TanStack Query provider)
├── lib/                   # Core utilities: auth layers, helper functions, constants
├── routes/                # TanStack Router file-based routes
├── router.tsx             # Router instance creation + SSR-query integration
├── routeTree.gen.ts       # Auto-generated route tree (do not edit)
└── styles.css             # Global CSS (Tailwind entry point)
```

## Features

- **Authentication** — Email/password login, registration, forgot password, and GitHub OAuth via Better Auth.
- **Dashboard layout** — Sidebar navigation with collapsible groups and user menu.
- **Profile management** — User profile page with avatar upload and password change.
- **Dark mode** — System/light/dark theme toggle via next-themes.
- **Auth guards** — Route-level protection with `_authed` and `_guest` layout groups.
- **Type-safe env** — Environment variable validation with `@t3-oss/env-core`.
- **SSR + Query** — Server-side rendering with TanStack Query hydration.

## Deploying to Production

The [vite config](./vite.config.ts) uses Nitro v3, which supports many [deployment presets](https://v3.nitro.build/deploy) like Vercel, Netlify, and Node.

Refer to the [TanStack Start hosting docs](https://tanstack.com/start/latest/docs/framework/react/guide/hosting) for deploying to other platforms.

## Also Check Out

- [TanStarter](https://github.com/mugnavo/tanstarter) — The original minimal TanStack Start starter template that inspired this project.
- [TanStack CLI & MCP](https://tanstack.com/cli/latest) — The official CLI, MCP server, and AI toolkit for TanStack.
- [awesome-tanstack-start](https://github.com/Balastrong/awesome-tanstack-start) — A curated list of awesome resources for TanStack Start.
- [shadcn/ui Directory](https://ui.shadcn.com/docs/directory) — Component directories & registries for shadcn/ui.
