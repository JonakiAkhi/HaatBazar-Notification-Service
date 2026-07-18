# Haat-Bazar Frontend

React (Vite) frontend for the Haat-Bazar e-commerce project. Talks to the
backend through the API Gateway — never directly to individual microservices.

## Tech stack

- React 18 + Vite
- React Router (page navigation)
- Axios (API calls)
- Tailwind CSS (styling)

## Pages included

| Page | Route | Talks to |
|---|---|---|
| Home | `/` | — |
| Login | `/login` | `auth-service` via gateway |
| Register | `/register` | `auth-service` via gateway |
| Products | `/products` | `Product-service` via gateway |
| Cart | `/cart` | local state only (checkout → order-service, not wired yet) |
| Notifications | `/notifications` | `notification-service` via gateway |

## Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

**Before running**, make sure the backend is up: `eureka-server` → `auth-service`
/ `Product-service` / `notification-service` → `api-gateway`, in that order.
The gateway must be reachable at `http://localhost:8080` (set in
`src/api/axiosClient.js` if your team uses a different port).

## API endpoints assumed

These are the endpoint shapes this frontend expects. If a teammate's actual
service uses different paths/response shapes, update the matching file in
`src/api/`:

- `POST /api/auth/register` — `{ name, email, password }`
- `POST /api/auth/login` — `{ email, password }` → `{ token, user: { id, name, email } }`
- `GET /api/products` — list of `{ id, name, description, price }`
- `GET /api/notifications/user/{userId}` — list of notifications
- `POST /api/notifications` — `{ userId, type, message, channel }`

## Project structure

```
src/
├── api/            axios calls, one file per backend service
├── components/    Navbar, Footer, ProductCard
├── context/        AuthContext (login state), CartContext (cart state)
├── pages/          one file per route
├── App.jsx          routes are wired here
└── main.jsx        entry point
```

## How the team can split work

Each page/component is its own file, so multiple people can work on
different pages without touching the same file:
- Person A: Login/Register pages + AuthContext
- Person B: Products page + ProductCard
- Person C: Cart page + CartContext
- Person D: Notifications page (already wired to the working
  notification-service)

## Pushing your changes

```bash
git add .
git commit -m "describe what you changed"
git push origin main
```

If you don't have push access to the main repo, fork it, push to your fork,
and open a Pull Request instead.
