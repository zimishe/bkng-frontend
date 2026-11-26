# Backend Test Frontend

A small Next.js frontend for testing a local Express backend.

## Run locally

Start the Express backend on `http://localhost:3000`, then run:

```bash
npm run dev
```

Open the frontend at [http://localhost:4000](http://localhost:4000). The
development and production Next.js servers both use port `4000`.

## Authentication requests

- `/login` sends `POST http://localhost:3000/auth/login` with JSON containing
  `email` and `password`. On success, it navigates to `/`.
- `/signup` sends `POST http://localhost:3000/auth/signup` with JSON containing
  `firstName`, `lastName`, `email`, and `password`. On success, it navigates to
  `/login`.
- Both requests include browser credentials so the backend can set its
  authentication cookie. The Home page is currently an unguarded placeholder.

Because the frontend and backend use different ports, configure Express CORS to
allow the exact origin `http://localhost:4000` with credentials enabled. The
backend must support JSON POST preflight requests and return its authentication
cookie with attributes that allow the browser to store it.
