# Deployment Guide

You do **not** need Docker for this. The Docker files in this repo
(`Dockerfile`, `docker-compose.yml`) are there as an *optional* alternative if
you ever want it — but the recommended path below doesn't touch them at all.

Recommended: **Railway** (backend + MySQL) + **Vercel** (frontend). Both have
free tiers, both build your code automatically from GitHub, no Docker or
server administration needed.

---

## Step 0: Push your code to GitHub

1. Create a new repository on GitHub.
2. From the `parking-project/` folder:
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
   The `.gitignore` files already make sure `.env`, `node_modules/`, and
   `target/` never get committed — only your source code and the
   `.env.example` templates go up.

---

## Step 1: Deploy the backend + MySQL on Railway

1. Go to [railway.app](https://railway.app) and sign up (GitHub login is easiest).
2. Click **New Project → Deploy from GitHub repo** → select your repo.
3. When asked which folder to deploy, point it at `backend/`. Railway
   auto-detects it's a Maven/Spring Boot project and builds it — you don't
   write any Dockerfile or config for this, it just works.
4. Click **New → Database → Add MySQL** in the same project. Railway creates
   a MySQL instance and gives you connection details automatically.
5. Click on your backend service → **Variables** tab → add these (values from
   the MySQL service's "Connect" tab, plus your own JWT secret):
   ```
   DB_URL=jdbc:mysql://<MYSQL_HOST>:<MYSQL_PORT>/<MYSQL_DATABASE>?useSSL=false&serverTimezone=UTC
   DB_USERNAME=<from MySQL service>
   DB_PASSWORD=<from MySQL service>
   JWT_SECRET=<generate a random 32+ char string — see below>
   DDL_AUTO=update
   CORS_ALLOWED_ORIGIN=http://localhost:5173
   ```
   To generate a JWT secret, run this on your own machine and paste the output:
   ```
   openssl rand -base64 48
   ```
   (No `openssl`? Any random 32+ character string works — even mashing your
   keyboard is fine, it just needs to be long and unguessable.)

   Leave `CORS_ALLOWED_ORIGIN` as-is for now — you'll update it in Step 3 once
   you know your frontend's URL.

6. Railway will build and deploy automatically. Once it's live, click the
   service → **Settings → Networking → Generate Domain** to get a public URL,
   e.g. `https://your-app.up.railway.app`. **Copy this URL — you need it next.**

7. Promote yourself to admin once your account exists (do this after you
   register through the deployed frontend in Step 3): open the MySQL service
   in Railway → **Data** tab → run:
   ```sql
   UPDATE users SET role = 'ADMIN' WHERE email = 'you@example.com';
   ```

---

## Step 2: Deploy the frontend on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up (GitHub login is easiest).
2. Click **Add New → Project** → import the same GitHub repo.
3. When it asks for the root directory, set it to `frontend/`.
4. Vercel auto-detects Vite. Before the first deploy, go to **Environment
   Variables** and add:
   ```
   VITE_API_BASE_URL=https://your-app.up.railway.app/api
   VITE_WS_URL=https://your-app.up.railway.app/ws
   ```
   (using the Railway URL you copied in Step 1.6 — these values get baked
   into the frontend at build time, so they must be set before you deploy.)
5. Click **Deploy**. Once done, you'll get a URL like
   `https://your-project.vercel.app`. **Copy this too.**

---

## Step 3: Connect the two

1. Go back to Railway → your backend service → **Variables**.
2. Update `CORS_ALLOWED_ORIGIN` to your exact Vercel URL:
   ```
   CORS_ALLOWED_ORIGIN=https://your-project.vercel.app
   ```
3. Save — Railway redeploys the backend automatically.
4. Visit your Vercel URL, register an account, then go promote it to ADMIN
   using the SQL command from Step 1.7.

That's it — the whole thing is live, on free tiers, with no Docker, no
servers to patch, and no manual deploy steps once it's wired up (every future
`git push` auto-redeploys both sides).

---

## Alternative platforms (if you don't want Railway/Vercel specifically)

The same no-Docker approach works with:
- **Backend + MySQL:** Render, or Railway's competitor apps — anything that
  can build a Maven project and give you a managed MySQL instance.
- **Frontend:** Netlify, Cloudflare Pages, or GitHub Pages (static Vite build)
  — same idea, set the `VITE_*` env vars before building.

---

## Optional: Docker Compose (only if you want it later)

If you ever want to run everything on your own VPS instead of managed
platforms, the `docker-compose.yml` and `Dockerfile`s in this repo let you do:
```
cp .env.example .env    # fill in real values
docker compose up --build -d
```
This spins up MySQL + backend + frontend together on one machine. You'd only
need this if you're managing your own server — for a resume project, the
Railway + Vercel path above is simpler and free.

---

## Production checklist

- [ ] `JWT_SECRET` is a real random value (never the placeholder default)
- [ ] `DB_PASSWORD` is strong and not committed anywhere
- [ ] `DDL_AUTO` set to `validate` once schema is final (avoid `update`
      silently altering a live production schema)
- [ ] `CORS_ALLOWED_ORIGIN` matches your real frontend URL exactly (including
      `https://` and no trailing slash)
- [ ] `.env` files exist only in Railway/Vercel's dashboard, never pushed to git
