# CaseOS

The intelligent operating system for government cases — Ministry of Housing and Public Works, Bangladesh.

A presentation-ready demo of a Ministry-wide case operations platform. Users enter a populated environment with 1,284 active cases, then can add a new case via the preserved six-document AI extraction flow.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS 4 · Framer Motion · Zustand · Lucide

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo story

1. **Landing** → Enter Demo → **Login** (or Enter Demo Workspace)
2. Complete **onboarding** once (persisted) → **Home dashboard** with live portfolio metrics
3. Explore **CaseQ**, open existing cases, **Management**, **Migration**, **Ask CaseOS**
4. **Add New Case** → upload six sample PDFs → processing → review → create
5. Watch portfolio update **1,284 → 1,285**
6. Assign **Md. Arif Rahman** → request approval → switch to Supervisor → approve
7. Switch to Ministry Leadership → Intelligence overview
8. Ask: *"Why is this case high risk?"*

## Key routes

| Route | Purpose |
|-------|---------|
| `/` | Landing |
| `/login` `/signup` `/onboarding` | Auth & setup |
| `/app/home` | Operational dashboard |
| `/app/caseq` | Case queue |
| `/app/cases/[id]` | Case workspace |
| `/app/cases/new/upload` | Document intake (preserved flow) |
| `/app/intelligence` | Oversight & insight |
| `/app/management/*` | Ministry management |
| `/app/migration` | Historical migration studio |
| `/app/admin/*` | Administration |

## Demo controls

Use the avatar menu → **Demo controls** to reset, seed, or jump to key screens.

Sample PDFs live in `public/demo-documents/`.
