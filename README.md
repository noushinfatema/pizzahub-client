# PizzaHub — Pizza Ordering & Delivery Platform (Client)

Customers discover local pizza shops, browse their menus and order; vendors publish
menu items and manage orders; admins manage users, approvals and transactions.
Vendors upgrade to **Premium** (one-time Stripe payment, verified server-side,
**no webhooks**) for unlimited items, a badge and featured placement.
Customer orders are **Demo Payment** (pay on delivery) — no real charge.

- **Live site:** https://pizzahub-frontend-cyan.vercel.app
- **Client repo:** https://github.com/noushinfatema/pizzahub-client
- **Server repo:** https://github.com/noushinfatema/pizzahub-server

## Features
- Better Auth: email/password (6+ chars, upper+lower) + Google OAuth; role = customer/vendor at sign-up (admin is assigned in MongoDB only); optional profile image uploaded via the server's ImgBB endpoint.
- Home: hero, featured approved items (≥6, premium first), 6 categories, Why PizzaHub, How It Works, testimonials; Framer Motion animations.
- Browse Menu: search, category/location filters, price range, sorting (newest, price ↑↓), pagination, loading/empty states.
- Item details + ordering (login required; vendors can't order own items; admins can't order; duplicate active order for same item+date blocked; totals computed server-side).
- Role dashboards (single shared layout, server-enforced roles): customer overview/orders/cancel + status timeline; vendor CRUD menu, availability, incoming orders accept/reject/complete, Premium page, stats charts; admin users (search/filter/block/role), menu approvals, transactions (read-only), orders, stats.
- Dark/light mode, toasts (no `alert()`), responsive, custom 404.

## Tech stack / npm packages
Next.js 16 (App Router, TS), Tailwind CSS 4, shadcn-style UI (`@base-ui/react`, `class-variance-authority`, `cn`), `framer-motion`, `lucide-react`, `next-themes`, `sonner`, `better-auth` (client), `@stripe/stripe-js`.

## How to run locally
```bash
npm install
# .env (names only — see PROJECT_CONTEXT.md): NEXT_PUBLIC_API_URL, BETTER_AUTH_URL, NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
npm run dev        # http://localhost:3000
npm run build      # production build
```
Start the server repo first (all APIs + Better Auth live there; there are intentionally **no Next.js API routes**). Set `NEXT_PUBLIC_API_URL=http://localhost:8000`.

## Challenge implementation notes
- **Advanced search/sorting:** query params on `GET /api/menu/public` (`search`, `category`, `location`, `minPrice`, `maxPrice`, `sort=price-asc|price-desc|newest`, `page`, `limit`).
- **JWT/token verification:** Express middleware resolves the Better Auth session from headers, or verifies a Bearer JWT with `jose` using `BETTER_AUTH_SECRET`; user is re-loaded from MongoDB, then role middleware returns 401/403. See server README.
- Full architecture, env vars, Stripe flow and admin setup: [`PROJECT_CONTEXT.md`](./PROJECT_CONTEXT.md).
