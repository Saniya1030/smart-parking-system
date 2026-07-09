# Parking Management System

Full-stack project: Spring Boot + Spring Security (JWT) + WebSocket + MySQL backend,
React + Tailwind frontend.

## Backend setup (Spring Boot)

1. Requires Java 17+ and Maven.
2. Copy the env template and fill in your real values:
   ```
   cd backend
   cp .env.example .env
   ```
   Edit `.env` — at minimum set `DB_PASSWORD` and `JWT_SECRET`. The `.env` is
   auto-loaded at startup (via `spring-dotenv`) and is git-ignored, so real
   secrets never get committed.
3. From `backend/`, run:
   ```
   mvn spring-boot:run
   ```
   Server starts on `http://localhost:8080`.
4. The first registered admin must be created manually — self-registration always
   creates a `USER`. Either:
   - Insert a row directly in MySQL and set `role='ADMIN'`, or
   - Register normally, then run:
     ```sql
     UPDATE users SET role = 'ADMIN' WHERE email = 'you@example.com';
     ```

## Frontend setup (React + Vite)

1. Requires Node.js 18+.
2. Copy the env template:
   ```
   cd frontend
   cp .env.example .env
   ```
   Defaults already point at `http://localhost:8080`, so local dev works
   out of the box — only change this if your backend runs elsewhere.
3. From `frontend/`, run:
   ```
   npm install
   npm run dev
   ```
4. Opens on `http://localhost:5173`.

## Deploying

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for:
- One-command local/VPS deployment with `docker compose up`
- Splitting backend (Railway/Render) + frontend (Vercel/Netlify) for free-tier
  cloud hosting
- A production checklist (JWT secrets, CORS, schema management, HTTPS)

## Features included

- JWT login/register (user + admin roles)
- Parking slot & floor CRUD (admin only, under /api/admin/**)
- Book / cancel a slot (user)
- Real-time slot status + booking notifications via WebSocket (STOMP + SockJS)
- Filter slots by floor & vehicle type
- Booking history (per user)
- Admin dashboard with live counts (total/available/occupied/maintenance slots,
  today's bookings, total users)
- Basic profile view/edit

## Notes

- CORS is restricted to `http://localhost:5173` — change
  `app.cors.allowed-origin` in `application.properties` if your frontend runs
  elsewhere.
- Passwords are hashed with BCrypt.
- The WebSocket endpoint is `/ws` (SockJS), topics are `/topic/slots` and
  `/topic/notifications`.
