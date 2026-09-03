<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

# Feature-Driven Directory Architecture

Strictly adhere to the following feature-based structure for organizing code:
- **Routing:** `app/{feature}/page.tsx`
  - Use standard App Router patterns for CRUD: `create/page.tsx`, `[id]/page.tsx`, and `[id]/edit/page.tsx`.
- **Components:** - `features/{feature}/components/*` (for feature-specific components)
  - `features/common/components/*` (for shared/global components)
- **Utilities:**
  - `lib/utils/{feature}/*` (for feature-specific utils)
  - `lib/utils/common/*` (for shared/global utils)
- **Hooks:** - `hooks/{feature}/*` (e.g., `use-*.ts`, `use-*-mutations.ts`, `keys.ts`, `index.ts`)
- **Types:** - `types/{feature}/*` (e.g., `*.ts`, `create-*.ts`, `update-*.ts`, `index.ts`)

# Navigation Platform (@/nav)

The `nav/` directory is the single source of truth for routing, sidebar items, breadcrumbs, and access control.
- **Centralized Imports:** Always import navigation utilities, routes, and access validators directly from `@/nav`. Do not use legacy shims (e.g., `config/nav.config.ts`).
- **Strict Routing (No Hardcoded Paths):** NEVER write raw strings (e.g., `'/users/dashboard/finance'`) or template literals (`${DASHBOARD_BASE}/...`) for internal navigation. Exclusively use the generated `routes` builder (e.g., `routes.finance.receipts.detail(id).href` or `routes.finance.receipts.new`).
- **Metadata is King:** Do NOT hand-author sidebar arrays, breadcrumb maps, or access gates within UI components.
- **Adding New Routes:**
  1. Create the folder under the app dashboard directory (triggers `nav/generated/` codegen).
  2. Register its UI representation (label, icon, order, access, hidden flags) strictly within its respective `nav/metadata/<module>.meta.ts` file.
- **Access Control:** Manage visibility using `canAccess`, `filterNavByAccess`, `isAdmin`, or `isManagerOrAbove` from `@/nav`. Define access gates in the route's metadata, not the UI components.
- **Public Routes:** For pages outside the generated dashboard tree, use the flat `publicRoutes` object exported from `@/nav`.

<!-- END:nextjs-agent-rules -->
