# DemoTrade — Quick Launch Guide

A full-stack MERN stock trading simulation platform with three decoupled services:

| App | Directory | Default URL | Purpose |
| :--- | :--- | :--- | :--- |
| **Backend API** | `backend/` | `http://localhost:3002` | Express 5 REST API, MongoDB persistence, JWT auth, Yahoo Finance quotes |
| **Public Portal** | `frontend/` | `http://localhost:3000` | Landing pages, market snapshot chart, user signup & login |
| **Trading Dashboard** | `dashboard/` | `http://localhost:3001` | Protected trading UI (Watchlist, Orders, Holdings, Positions, Funds, Apps) |

---

## 1. Prerequisites

- **Node.js**: `>= 18` (check with `node -v`)
- **npm**: bundled with Node.js
- **MongoDB**: MongoDB Atlas connection string or local MongoDB instance

---

## 2. One-Time Setup

### A. Install Dependencies

Run from the repository root:

```bash
npm --prefix backend install
npm --prefix frontend install
npm --prefix dashboard install
```

### B. Configure Environment Variables

Copy the `.env.example` files in each package to `.env` and fill in your values:

#### 1. `backend/.env` (template: `backend/.env.example`)
```env
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/<dbname>
JWT_SECRET=<random-secret-string>
FRONTEND_URL=http://localhost:3000
DASHBOARD_URL=http://localhost:3001
PORT=3002
```

#### 2. `frontend/.env` (template: `frontend/.env.example`)
```env
REACT_APP_BACKEND_URL=http://localhost:3002
REACT_APP_DASHBOARD_URL=http://localhost:3001
```

#### 3. `dashboard/.env` (template: `dashboard/.env.example`)
```env
PORT=3001
REACT_APP_BACKEND_URL=http://localhost:3002
REACT_APP_FRONTEND_URL=http://localhost:3000
```

---

## 3. Start All Services (Local Development)

Open **three terminals** from the repository root:

**Terminal 1 — Backend (`:3002`)**
```bash
npm --prefix backend run dev
# or for production mode:
npm --prefix backend start
```

**Terminal 2 — Public Frontend (`:3000`)**
```bash
npm --prefix frontend start
```

**Terminal 3 — Trading Dashboard (`:3001`)**
```bash
npm --prefix dashboard start
```

---

## 4. User Walkthrough

1. Open `http://localhost:3000` to view the landing portal and live 30-day `RELIANCE.NS` chart.
2. Go to **Signup** (`/signup`) and create an account (password minimum 6 characters).
3. Go to **Login** (`/login`) and sign in — you will be redirected to `http://localhost:3001` with an authenticated JWT session.
4. In the **Dashboard**:
   - Filter instruments in the left **WatchList** search bar and place **Buy / Sell** orders.
   - Inspect **Orders** (`/orders`), **Holdings** (`/holdings`), **Positions** (`/positions`), **Funds** (`/funds`), and **Apps** (`/apps`).
   - Click your profile avatar in the top-right menu to **Logout**.

---

## 5. Project Structure

```text
.
├── backend/
│   ├── server.js                 # DB connection + server startup
│   └── src/
│       ├── app.js                # Express app, security headers, CORS, routes
│       ├── config/               # db.js, env.js
│       ├── controllers/          # auth, order, portfolio, stock
│       ├── middleware/           # authMiddleware.js, errorHandler.js
│       ├── models/               # Holding.js, Order.js, Position.js, User.js
│       ├── routes/               # authRoutes, orderRoutes, portfolioRoutes, stockRoutes
│       ├── services/             # orderService.js, stockService.js
│       └── utils/                # jwt.js (HS256 sign & verify)
├── frontend/src/
│   ├── App.js                    # Public router
│   ├── services/api.js           # Axios client
│   ├── components/               # layout/, common/, charts/StockChart.js
│   └── pages/                    # home/, about/, products/, pricing/, support/, auth/
└── dashboard/src/
    ├── App.js                    # Context provider + dashboard router
    ├── context/GeneralContext.js # Auth session + buy/sell modal + portfolio refresh state
    ├── services/api.js           # Authenticated Axios client (Bearer JWT)
    ├── components/               # layout/, charts/, trading/
    └── pages/                    # Home, Dashboard, Summary, Orders, Holdings, Positions, Funds, Apps
```

---

## 6. Backend API Reference

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | No | Health check (`"Backend is running"`) |
| `GET` | `/stock/:symbol` | No | 30-day daily closing quotes via `yahoo-finance2` |
| `POST` | `/signup` | No | Register new user (`fullName`, `email`, `username`, `password`) |
| `POST` | `/login` | No | Authenticate user, set `authToken` cookie, return JWT + user |
| `POST` | `/logout` | No | Clear `authToken` cookie |
| `GET` | `/me` | Yes | Return authenticated user profile |
| `GET` | `/allHoldings` | Yes | Fetch user-scoped holdings (or base holdings before first trade) |
| `GET` | `/allPositions` | Yes | Fetch user-scoped positions (or base positions) |
| `GET` | `/allOrders` | Yes | Fetch user order history (newest first) |
| `POST` | `/newOrder` | Yes | Validate & save `BUY`/`SELL` order and sync user holdings |

---

## 7. Verification Commands (Tests, Lint & Builds)

```bash
# Backend syntax & tests
node --check backend/server.js
npm --prefix backend test

# Frontend tests & production build
npm --prefix frontend test -- --watchAll=false
npm --prefix frontend run build

# Dashboard tests & production build
npm --prefix dashboard test -- --watchAll=false
npm --prefix dashboard run build
```

---

## 8. Troubleshooting

- **Backend exits with `MONGO_URI is missing in .env`**: Ensure `backend/.env` exists and defines a valid `MONGO_URI`.
- **Dashboard shows `Session Required`**: Sign in through `http://localhost:3000/login` so a valid JWT is issued and stored.
- **CORS errors in browser**: Confirm `FRONTEND_URL` and `DASHBOARD_URL` in `backend/.env` match your exact frontend/dashboard origins (no mismatched port or protocol).
- **Dashboard starts on port 3000 instead of 3001**: Verify `PORT=3001` is set in `dashboard/.env`.
