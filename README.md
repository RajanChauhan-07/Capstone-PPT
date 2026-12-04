# RAG

## Repository layout

- `frontend/` contains the Next.js app. Its routes live in `frontend/src/app/`.
- `backend/` is reserved for API and server-side code.
- `database/` is reserved for schema, migrations, and seed files.

## Frontend development

From the repository root:

```sh
cd frontend
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` from `frontend/` to check the app.

## Frontend UI

The homepage demonstrates the Iris Scroll component. Its text, photo, and
caption are set in `frontend/src/app/page.tsx`. The photo and font are served
locally.

Tailwind loads from `frontend/src/app/globals.css`. The shadcn configuration
in `frontend/components.json` maps `@/components/ui` to
`frontend/src/components/ui/`, so generated UI primitives and shared
components use the same import path. Run shadcn CLI commands from
`frontend/` when adding registry components.
