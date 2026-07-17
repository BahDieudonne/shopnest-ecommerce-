# ShopNest — Full-Stack E-Commerce Platform

A production-quality MERN e-commerce platform: a customer storefront and a separate admin dashboard, backed by a complete REST API.

**Stack:** React 18 + Vite + Tailwind CSS + Redux Toolkit + TanStack Query (frontend) · Node.js + Express + MongoDB + Mongoose + JWT (backend)

---

## What's included

- **Customer site:** home, shop with filters/sorting, category pages, search with instant suggestions, product details (gallery, variants, reviews, related/recently viewed), wishlist, cart with coupons, multi-step checkout, order history/tracking, saved addresses, profile, auth (register/login/forgot/reset password), contact/about/FAQ/legal pages
- **Admin dashboard:** revenue/order/product/customer stats, charts (monthly revenue, order status breakdown, top categories, product performance), product CRUD with bulk actions, category CRUD, order management with status updates, customer management, coupon management, inventory with low-stock alerts
- **Backend:** JWT auth with role-based access, full REST API for products/categories/orders/cart/wishlist/reviews/coupons/users/dashboard analytics, MongoDB models with validation, rate limiting, centralized error handling
- **Seed data:** 48 real products across 12 categories, using genuine Unsplash photography (free, no attribution required), 3 starter coupons, 10 sample customers, 25 sample orders so the admin analytics have real numbers to show

## What's intentionally simplified

Being upfront about scope decisions made to keep this a working, honest deliverable rather than a wall of unfinished stubs:

- **Payments are simulated.** Checkout supports card / mobile money / cash-on-delivery, but card/mobile-money payments are marked "paid" immediately rather than calling a real payment gateway (Stripe, Flutterwave, etc.). Wiring up a real gateway means adding their SDK and webhook handling — happy to help with that as a next step.
- **Product images** are real Unsplash photography (not placeholders), reused sensibly across similar products in the same category, rather than one bespoke photoshoot per SKU.
- **Email sending** falls back to console logging if you don't configure real SMTP credentials in `.env` — so registration/password reset/order confirmation all work end-to-end in dev without needing an email provider.
- **Bulk product "discount"** in the admin panel sets a display discount percentage rather than recalculating `oldPrice` per item, since that requires a pricing decision (percentage of what?) that's better made deliberately per catalog.

---

## Project structure

```
ecommerce/
├── backend/           Express REST API
│   ├── config/         MongoDB connection
│   ├── controllers/    Route handlers (business logic)
│   ├── middleware/      Auth, error handling
│   ├── models/          Mongoose schemas
│   ├── routes/          Express routers
│   ├── seed/             Seed data + seeder script
│   ├── utils/            JWT, email, order number helpers
│   ├── .env.example
│   └── server.js
└── frontend/           React + Vite app
    ├── src/
    │   ├── api/           Axios client
    │   ├── components/    Shared UI + admin layout
    │   ├── hooks/         React Query hooks
    │   ├── pages/         Route-level pages (+ pages/admin)
    │   ├── store/         Redux Toolkit slices
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    └── vite.config.js
```

---

## Installation

### Prerequisites
- Node.js 18+
- A MongoDB database — either a local `mongod` instance or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

### 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — any long random string
- `CLIENT_URL` — `http://localhost:5173` for local dev
- SMTP variables are optional in dev (emails will log to console instead)

Seed the database with categories, products, users, coupons, and sample orders:

```bash
npm run seed
```

This prints admin and customer demo credentials when it finishes. To wipe all seeded data: `npm run seed:destroy`.

Start the API:

```bash
npm run dev
```

The API runs on `http://localhost:5000`. Visit `http://localhost:5000/api/health` to confirm it's up.

### 2. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173` and proxies `/api` requests to the backend automatically (see `vite.config.js`).

### 3. Log in

After seeding:
- **Admin:** `admin@shopnest.com` / `Admin@12345` → visit `/admin`
- **Customer:** `amara.nkeng@example.com` / `Customer@123` (or any of the other 9 seeded customers, following the pattern `firstname.lastname@example.com`)

---

## Deployment

### Database → MongoDB Atlas
Create a free cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas), whitelist your deployment's IP (or `0.0.0.0/0` for simplicity), and copy the connection string into your backend's `MONGO_URI`.

### Backend → Render or Railway
1. Push the `backend/` folder to a GitHub repo (or the whole `ecommerce/` monorepo with `backend` as the root directory in your service settings).
2. Create a new Web Service, set the root directory to `backend`, build command `npm install`, start command `npm start`.
3. Add all variables from `.env.example` in the service's environment settings, pointing `MONGO_URI` at your Atlas cluster and `CLIENT_URL` at your deployed frontend URL.
4. After the first deploy, run `npm run seed` once (Render/Railway both offer a one-off shell/job runner) to populate the database.

### Frontend → Vercel
1. Import the `frontend/` folder as a new Vercel project (set the root directory to `frontend`).
2. Build command `npm run build`, output directory `dist`.
3. Update `src/api/axios.js`'s `baseURL` to your deployed backend's `/api` URL (or wire it through `VITE_API_URL` and read it via `import.meta.env.VITE_API_URL`), and redeploy.
4. Set `CLIENT_URL` on the backend to your Vercel domain so CORS and password-reset links work correctly.

---

## API overview

All endpoints are under `/api`. Highlights:

| Area | Endpoints |
|---|---|
| Auth | `POST /auth/register`, `/auth/login`, `/auth/forgot-password`, `PUT /auth/reset-password/:token`, `GET/PUT /auth/me`, address CRUD under `/auth/addresses` |
| Products | `GET /products` (filter/search/sort/paginate), `GET /products/:idOrSlug`, admin CRUD, `/products/bulk-delete`, `/products/bulk-update`, `/products/low-stock`, reviews under `/products/:id/reviews` |
| Categories | `GET /categories`, `GET /categories/:slug`, admin CRUD |
| Cart | `GET/POST/PUT/DELETE /cart`, `/cart/coupon` |
| Wishlist | `GET/POST/DELETE /wishlist/:productId` |
| Orders | `POST /orders` (checkout), `GET /orders/my-orders`, `GET /orders/:id`, `PUT /orders/:id/pay`, `PUT /orders/:id/cancel`, admin: `GET /orders`, `PUT /orders/:id/status` |
| Coupons | Admin CRUD, `GET /coupons/validate/:code` |
| Users | Admin: `GET /users`, `GET /users/:id`, `PUT /users/:id` |
| Dashboard | Admin: `/dashboard/summary`, `/monthly-sales`, `/best-sellers`, `/recent-orders`, `/top-categories`, `/order-status-breakdown` |

Full request/response shapes are visible directly in `backend/controllers/*.js` — each handler is commented with its route and access level.

---

## A note on going further

This is a real, working foundation — not a mockup — but a genuine commercial launch would still want: a real payment gateway integration, image upload/CDN (currently images are URL strings), email verification enforcement, automated tests, and a security review before handling live customer payments. Happy to help build out any of those next.
