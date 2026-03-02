# AGENTS.md

## Deskripsi Proyek

TanSta adalah starter template full-stack berbasis TanStack Start (React 19 SSR) dengan autentikasi, database, dan theming siap pakai.

## Tech Stack

| Area | Teknologi |
|---|---|
| Framework | TanStack Start (SSR, file-based routing) |
| UI | React 19, Tailwind CSS v4, shadcn/ui (new-york style), Radix UI |
| Auth | Better Auth v1.5 (email/password + GitHub OAuth) |
| Database | PostgreSQL via Drizzle ORM |
| Forms | React Hook Form + Zod v4 |
| Data Fetching | TanStack Query v5 |
| Theming | next-themes |
| Env Validation | @t3-oss/env-core |
| Linting/Formatting | Biome |
| Runtime/Package Manager | Bun |
| Icons | @tabler/icons-react, lucide-react |
| Toasts | Sonner |
| Bundler | Vite 7 + Nitro |

## Struktur Proyek

```
src/
├── components/ui/         # Primitif shadcn/ui (auto-generated, excluded dari lint, jangan diedit manual)
├── components/custom/     # Komponen kustom reusable yang bersifat umum (bukan fitur spesifik)
├── components/            # Komponen app-level bersama (error boundary, not-found)
├── constants/             # Konstanta app-wide (contoh: konfigurasi navigasi sidebar)
├── db/                    # Setup Drizzle ORM: client database dan skema
├── env/                   # Validasi environment variables type-safe (client + server)
├── features/              # Modul fitur, diorganisasi per fitur (auth, dashboard, theme)
├── hooks/                 # Custom React hooks
├── integrations/          # Integrasi third-party (contoh: TanStack Query provider)
├── lib/                   # Utilitas inti: auth layers, helper functions, konstanta
├── routes/                # TanStack Router file-based routes
├── router.tsx             # Pembuatan router instance + integrasi SSR-query
├── routeTree.gen.ts       # Route tree auto-generated (JANGAN diedit manual)
└── styles.css             # Global CSS (entry point Tailwind)
```

## Konvensi Kode

### Penamaan Tipe

- Selalu gunakan `type`, tidak pernah `interface`.
- Prefix `T` untuk domain/structural types: `TNavLink`, `TSidebarNavGroup`, `TSidebarNavItem`.
- PascalCase tanpa prefix untuk schema-inferred types: `LoginSchema`, `RegisterSchema`.

### Ekspor

- Selalu named export, tidak pernah default export.
- Komponen diekspor sebagai function declaration: `export function ComponentName() { ... }`.

### Penamaan File

- kebab-case untuk semua file: `auth-card.tsx`, `use-auth.ts`, `form-schema.ts`.
- Direktori juga kebab-case atau lowercase: `features/`, `dashboard/`, `tanstack-query/`.

### Urutan Import

Diatur otomatis oleh Biome (`organizeImports: on`), dengan urutan 3 tingkat:

1. External packages (alphabetical)
2. Internal absolute imports via `@/` alias (alphabetical)
3. Relative imports

### Import Tipe

- Gunakan inline `type` keyword karena `verbatimModuleSyntax: true` di tsconfig.
- Contoh: `import type { QueryClient } from "..."` atau `import { type LoginSchema, loginSchema } from "..."`.

### Styling

- Tailwind CSS v4 utility classes secara inline.
- Gunakan helper `cn()` dari `@/lib/utils` untuk menggabungkan class (clsx + tailwind-merge).
- CSS variables dari shadcn: `text-muted-foreground`, `bg-background`, dll.
- Tidak ada CSS modules, styled-components, atau Emotion.

### Props Komponen

- Gunakan tipe dari file `types.ts` terkait: `({ href, label, icon }: TNavLink)`.
- Gunakan React utility types jika sesuai: `PropsWithChildren`, `React.ComponentProps<typeof X>`.
- Jangan deklarasi inline `Props` interface/type di dalam file komponen.

### Server Functions

- Prefix `$` untuk server functions TanStack Start: `$getUser`, `$authMiddleware`.

### Formatter (Biome)

- 2-space indent, double quotes, 120 character line width.
- `src/components/ui/` dan `routeTree.gen.ts` di-exclude dari lint/format.

## Pola Arsitektur

### Organisasi Fitur

Komponen, tipe, dan skema diorganisasi per fitur di `src/features/`, bukan per jenis komponen. Setiap folder fitur berisi komponen, tipe, dan logika terkait fitur tersebut.

### Auth (4 Layer)

1. **Server auth instance** (`lib/auth.ts`) — konfigurasi Better Auth dengan Drizzle adapter.
2. **Server functions** (`lib/auth-functions.ts`) — server functions dengan prefix `$` dan middleware.
3. **Client auth** (`lib/auth-client.tsx`) — instance `createAuthClient` untuk sisi klien.
4. **Query integration** (`lib/auth-queries.tsx` + `hooks/use-auth.ts`) — `queryOptions()` factory + hooks `useAuth`/`useAuthSuspense`.

### Routing

- File-based routing dengan TanStack Router (auto-generated `routeTree.gen.ts`).
- Layout group dengan prefix `_` (`_authed`, `_guest`) — pathless, hanya untuk layout dan auth guard.
- Auth guard via `beforeLoad` hook di layout route.
- Setiap route file mengekspor `const Route = createFileRoute(...)({...})`.

### Data Fetching

- `queryOptions()` factory pattern untuk mendefinisikan query.
- TanStack Query untuk caching dan state management server.
- Invalidasi query setelah mutasi: `queryClient.invalidateQueries(...)`.

## File yang Tidak Boleh Diedit Manual

- `src/routeTree.gen.ts` — auto-generated oleh TanStack Router.
- `src/components/ui/*` — auto-generated oleh shadcn CLI.

## Perintah Umum

```bash
bun dev          # Jalankan development server
bun run build    # Build untuk production
bun run preview  # Preview build production
bun start        # Jalankan production server
bun run lint     # Jalankan Biome linter
bun run format   # Jalankan Biome formatter
```
