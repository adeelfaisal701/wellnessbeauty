# Wellness Beauty Backend

Standalone Express API for Railway. MongoDB is intentionally not connected yet; the current in-memory store is preserved for local and deployment testing.

## Local setup

```bash
npm install
copy .env.example .env
npm run dev
```

The API runs at `http://localhost:4000` by default.

## Production

Set the Railway service root directory to `backend` and configure:

- `PORT`: supplied by Railway, with `4000` as the local fallback
- `FRONTEND_ORIGINS`: comma-separated Vercel origin(s), such as `https://your-app.vercel.app`

Run with `npm start` after `npm run build`.
