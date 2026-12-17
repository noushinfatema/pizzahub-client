# PizzaHub — Project Context

PizzaHub is a role-based pizza ordering & delivery platform: customers order from local
vendor shops, vendors publish menu items (admin-approved) and manage orders, admins
manage users/items/transactions. Vendors get **Premium** (one-time Stripe payment)
for unlimited active items, a badge and featured placement. Customer orders use a
clearly-labelled **Demo Payment** (pay on delivery) — Stripe is only for Premium.

## Tech stack
- **Client** (`pizzahub-client`): Next.js 16 (App Router, TypeScript), Tailwind CSS 4,
  ShadCN-style components (Base UI button), Framer Motion (`framer-motion`), lucide-react,
  `next-themes` (dark/light), `sonner` toasts, Better Auth **client** (`better-auth/react`).
- **Server** (`pizzahub-server`): Express 5 (JavaScript ESM), Better Auth + MongoDB adapter
  mounted on Express, MongoDB driver, Stripe SDK, Multer, jose (Bearer JWT verification).
- **DB**: MongoDB (`pizzahubDB`). **Images**: ImgBB (server-side key). **Auth**: Better Auth
  (email/password + Google OAuth).

## Architecture (strict)
- Next.js = frontend only. **No Next.js API routes exist** (`app/api` was removed).
- The existing Express server hosts ALL APIs, including Better Auth:
  `app.all('/api/auth/*splat', toNodeHandler(auth))` in `pizzahub-server/index.js`.
- Mongo: one cached `MongoClient` singleton (`lib/db.js`, global-cached promise, never
  closed per request) shared by Better Auth and business APIs — this fixes
  `MongoTopologyClosedError`.
- Auth middleware flow: Better Auth session cookie via `auth.api.getSession({headers})`,
  otherwise `Authorization: Bearer <JWT>` verified with `jose` + `BETTER_AUTH_SECRET`.
  The user is then re-loaded fresh from MongoDB; role/premium/isBlocked always come from
  the DB, never from the client. `401` = unauthenticated, `403` = forbidden/blocked.

## Better Auth user fields (collection `user`)
`name, email, image, role (customer|vendor|admin, default customer), premium (bool,
default false, server-only), subscriptionPlan (free|premium, server-only), isBlocked
(bool, server-only), businessName, subscriptionExpiresAt`.
Public sign-up can only create `customer`/`vendor` (DB hook coerces `admin` away and
forces `premium=false`). **Admin promotion is manual, in MongoDB:**
`node scripts/make-admin.js <email>` (server repo) or
`db.user.updateOne({email:"…"},{$set:{role:"admin"}})`.

Demo accounts (seeded locally): `admin@pizzahub.local / Admin1234`,
`demo-vendor@pizzahub.local / Demo1234`, `demo-customer@pizzahub.local / Demo1234`.

## Collections
- `user` (Better Auth), `session`/`account` (Better Auth)
- `menuItems`: vendorId, itemName, category, description, price, location, images[],
  status (pending|approved|rejected|inactive), isActive, createdAt/updatedAt
- `orders`: itemId, vendorId, customerId, productName/productImage/price snapshots,
  quantity, totalAmount (computed server-side), deliveryDate, deliveryAddress, message,
  status (pending|accepted|rejected|cancelled|completed), timestamps
- `transactions`: vendorId, plan, amount, currency, stripeSessionId (unique),
  stripePaymentIntentId, priceId, status, createdAt, verifiedAt

Free plan rule: a non-Premium vendor can **create at most 3 items in total** (pending included — enforced in `POST /api/vendor/menu`); Premium = unlimited + featured.
New items start `pending`; editing an approved item sends it back to `pending`.

## API groups (all on Express, port 8000)
- Auth: `/api/auth/*` (Better Auth handler)
- Public menu: `GET /api/menu/public?search&category&location&minPrice&maxPrice&sort=price-asc|price-desc|newest&page&limit`, `GET /api/menu/featured`, `GET /api/menu/:id`
- Vendor menu: `POST/GET /api/vendor/menu`, `GET/PUT/DELETE /api/vendor/menu/:id`, `PATCH /api/vendor/menu/:id/availability`
- Orders: `POST /api/orders`, `GET /api/customer/orders[/:id]`, `PATCH /api/customer/orders/:id/cancel`, `GET /api/vendor/orders`, `PATCH /api/vendor/orders/:id/status`
- Me: `GET/PATCH /api/me` (role/premium/blocked in body are deliberately ignored)
- Stats: `/api/customer/stats`, `/api/vendor/stats`, `/api/admin/stats`
- Admin: `/api/admin/users[/:id]`, `PATCH .../block`, `PATCH .../role`, `/api/admin/menu[/:id/status]`, `/api/admin/orders`, `/api/admin/transactions`
- ImgBB: `POST /api/upload/image` (multipart `image`, ≤5MB, images only; key server-side)
- Stripe: `POST /api/stripe/create-checkout-session`, `POST /api/stripe/verify-payment`, `GET /api/stripe/payment-status`

## Stripe — NO WEBHOOKS
Vendor clicks Upgrade → server creates Checkout Session (`mode:"payment"`, price from
`STRIPE_PRICE_ID`, `customer_email` + `receipt_email` = session email, metadata
`userId`/`email`, `client_reference_id=userId`, quantity 1) → Stripe redirects to
`/payment-success?session_id={CHECKOUT_SESSION_ID}` → frontend calls
`POST /api/stripe/verify-payment` → server retrieves the session from Stripe and checks
owner (metadata + client_reference), mode, `payment_status==="paid"`, price id and
quantity from line items, amount > 0 → only then sets `premium:true` +
`subscriptionPlan:"premium"` on the Better Auth user and inserts a transaction
(unique `stripeSessionId` index makes re-verification idempotent). Already-premium
vendors cannot create another session (409).

## Routes
Public: `/`, `/menu`, `/menu/[id]`, `/sign-in`, `/sign-up`.
Dashboard (one shared layout, role-gated both in UI and on the server):
customer → overview/orders/profile-settings; vendor → overview/menu/new/edit/orders/
premium/profile-settings; admin → overview/users/menu-items/transactions/orders/
profile-settings. Plus `/payment-success`, `/payment-cancel`, `/profile-settings` (redirect), custom 404.

## Environment variables
Client `.env`: `NEXT_PUBLIC_API_URL`, `BETTER_AUTH_URL` (server URL), `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
Server `.env`: `MONGODB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID/SECRET`,
`STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, `IMGBB_API_KEY`, `CLIENT_URL`, `PORT`.
Never commit `.env`.

## Deployment
Server (Render/Railway/Vercel-compatible Node host): set server envs, `PORT` from host,
`CLIENT_URL` = live client URL, `BETTER_AUTH_URL` = live server URL, Google OAuth redirect
`/api/auth/callback/google` on the server origin. Client (Vercel): `NEXT_PUBLIC_API_URL` =
live server URL, `BETTER_AUTH_URL` = same. Run `npm run seed` (server) for demo data and
`node scripts/make-admin.js <email>` for the admin. No webhook endpoint exists or is needed.
