# Wellness Beauty

Wellness Beauty is split into two independently deployable applications:

- `frontend/`: Next.js storefront and admin UI for Vercel.
- `backend/`: Express API for Railway.

MongoDB is intentionally not connected yet. The backend currently uses the existing in-memory store, so data resets when the backend process restarts.

## Run locally

Start the backend in one terminal:

```powershell
Set-Location backend
npm install
Copy-Item .env.example .env
npm run dev
```

The backend runs at `http://localhost:4000`.

Start the frontend in a second terminal:

```powershell
Set-Location frontend
npm install
Copy-Item .env.example .env.local
npm run dev
```

The storefront runs at `http://localhost:3000` and the admin panel at `http://localhost:3000/admin`.

## Environment variables

Frontend (`frontend/.env.local`):

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Backend (`backend/.env`):

```env
PORT=4000
FRONTEND_ORIGINS=http://localhost:3000
```

For deployment, set `NEXT_PUBLIC_API_URL` in Vercel to the Railway API URL, and set `FRONTEND_ORIGINS` in Railway to the Vercel origin.

## Production checks

Frontend:

```powershell
Set-Location frontend
npm ci
npm run build
```

Backend:

```powershell
Set-Location backend
npm ci
npm run build
npm start
```

The backend exposes `GET /health`, product endpoints at `/api/products`, and order endpoints at `/api/orders` and `/api/orders/:id`.
