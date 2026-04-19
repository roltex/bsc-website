# BSC LLC — Marketing site

Modern React landing for [bsc.ge](https://www.bsc.ge) with **Georgian (default)**, **English**, and **Russian** locales, a flat 2026-style UI, and an **admin live inline editor** that persists copy to `data/content.json` via API routes.

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS 4  
- `next-intl` — `/ka`, `/en`, `/ru` prefixes  
- `jose` — signed `httpOnly` cookie for admin  
- `framer-motion` — section motion  
- Content storage — single JSON file on disk (good for a small site; back up `data/content.json`)

## Setup

1. **Install**
  ```bash
   npm install
  ```
2. **Environment**
  Copy `.env.example` to `.env.local` and set:
  - `ADMIN_PASSWORD` — login for the live editor (`/[locale]/admin/login`)
  - `JWT_SECRET` — long random string used to sign the session cookie
3. **Run**
  ```bash
   npm run dev
  ```
   Open [http://localhost:3000/ka](http://localhost:3000/ka) (middleware redirects `/` to the default locale).

## Live editor

1. Go to `/ka/admin/login` (or `/en/admin/login`, `/ru/admin/login`).
2. Sign in with `ADMIN_PASSWORD`.
3. You are redirected to `/ka/admin`. Click any text to edit (hover shows dashed outline). Use the floating bar to pick **KA / EN / RU** for the string you are editing, then **Save** to write `data/content.json`.

**Logout** clears the cookie. Saving calls `PUT /api/content` (requires a valid JWT).

## API


| Method | Path               | Auth       | Description                       |
| ------ | ------------------ | ---------- | --------------------------------- |
| `GET`  | `/api/content`     | No         | Returns current JSON              |
| `PUT`  | `/api/content`     | JWT cookie | Validates with Zod and saves file |
| `POST` | `/api/auth/login`  | No         | Sets cookie                       |
| `POST` | `/api/auth/logout` | No         | Clears cookie                     |


## Deploy notes

- **Secrets:** set `ADMIN_PASSWORD` and `JWT_SECRET` in the host environment (e.g. Vercel env vars).
- **Persistence:** the app writes to `data/content.json`. On **serverless** hosts the filesystem is often **ephemeral** — edits may not survive deploys unless you use persistent storage or commit/deploy the file from CI. For production CMS-style durability, move storage to a database or object store, or run Node on a VPS with a persistent disk.
- **Build:** `npm run build` then `npm start`.

## Scripts

- `npm run dev` — development server  
- `npm run build` — production build  
- `npm run start` — production server  
- `npm run lint` — ESLint

## License

Private — BSC LLC.