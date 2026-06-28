# Running the TVG Migration site in VS Code

A step-by-step guide to get the project running on your machine.

> **Important:** This is a **Next.js 14 app (React + TypeScript)** — *not* a static
> HTML site. You cannot open it by double-clicking a file. It runs through
> Node.js via the terminal. Follow the steps below.

---

## 1. Install the prerequisites (one-time)

1. **Node.js 20 LTS** — download from <https://nodejs.org> and install the **LTS**
   version. (Minimum supported is Node 18.17.)
   - Verify: open a terminal and run `node -v` → it should print `v18.17` or
     higher (`v20.x` recommended).
2. **VS Code** — <https://code.visualstudio.com>

---

## 2. Open the project in VS Code

1. Unzip `tvg-migration-handoff.zip`.
2. In VS Code: **File → Open Folder…** and select the **`tvg-migration`** folder
   (the one that directly contains `package.json`).

---

## 3. Open the integrated terminal

- Menu: **Terminal → New Terminal**, or press **Ctrl + `** (the backtick key,
  top-left of the keyboard).
- It opens already pointing at the project folder.

---

## 4. Install dependencies (one-time, ~1 minute)

```bash
npm install
```

This reads `package.json` and downloads everything into a `node_modules` folder.

---

## 5. Run the development server

```bash
npm run dev
```

When you see **`✓ Ready`**, open this in your browser:

```
http://localhost:3000
```

The site hot-reloads automatically as you edit files.
To stop the server: click in the terminal and press **Ctrl + C**.

---

## 6. (Optional) Enable the backend features

The **public website runs fully without any setup.** The **CRM, lead capture,
payments, and WhatsApp/email notifications** need service credentials:

1. Make a copy of `.env.example` and name it **`.env.local`**.
2. Fill in the keys — Supabase, PayTabs, Twilio, Resend (see `README.md`).
3. Stop the server (Ctrl + C) and run `npm run dev` again.

Without these, the marketing site works and the CRM shows **sample/demo data**.

> CRM access is restricted to an allowlist (`CRM_ALLOWED_EMAILS` in `.env.local`).
> See `README.md` for details.

---

## 7. Build for production / deploy

```bash
npm run build   # creates an optimized production build
npm start       # serves that build at http://localhost:3000
```

This project is built for **Vercel** (one-click deploys for Next.js): push it to
a GitHub repo and import it at <https://vercel.com>, or use the Vercel CLI. Add
the same environment variables in the Vercel dashboard.

---

## Recommended VS Code extensions

Open the Extensions panel (**Ctrl + Shift + X**) and install:

- **ESLint** — `dbaeumer.vscode-eslint`
- **Tailwind CSS IntelliSense** — `bradlc.vscode-tailwindcss`
- **Prettier – Code formatter** — `esbenp.prettier-vscode`

---

## Available commands (npm scripts)

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Create a production build |
| `npm start` | Run the production build locally |
| `npm run lint` | Check code style (ESLint) |
| `npm run typecheck` | TypeScript type-check (no output = all good) |

---

## Project map

| Folder | Contents |
| --- | --- |
| `app/` | Pages & routes — homepage, `/visas/[countryId]`, `/crm/*`, `/api/*` |
| `components/` | UI components — `layout`, `home`, `payment`, `crm` |
| `lib/` | Supabase, PayTabs, Twilio, country data, helpers |
| `types/` | Shared TypeScript types |
| `supabase/schema.sql` | Database schema (run this in your Supabase project) |
| `public/` | Static assets (e.g. the logo) |
| `middleware.ts` | Auth gate that protects the `/crm` routes |

---

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `npm: command not found` | Node.js isn't installed. Install Node LTS from nodejs.org, then **restart the terminal**. |
| `'next' is not recognized` / "Cannot find module" | You skipped step 4 — run `npm install`. |
| `Port 3000 is already in use` | Run `npm run dev -- -p 3001` and open `localhost:3001`, or close the app using port 3000. |
| Blank page / nothing loads | Make sure `npm run dev` is still running and you opened **http://localhost:3000** (a URL, not a file path). |
| Node version / engine errors | Upgrade to Node 18.17+ (20 LTS recommended). |

---

Questions about the architecture, data model, or remaining work? See `README.md`.
