# DemoTrade — Full-Stack MERN Stock Market Simulation

## Tech Stack
- **Frontend (`frontend/`, Port 3000)**: React 19, React Router, Axios, Chart.js
- **Dashboard (`dashboard/`, Port 3001)**: React 19, Material UI, Axios, Chart.js
- **Backend (`backend/`, Port 3002)**: Node.js, Express 5, Mongoose 8, MongoDB, `bcryptjs`, `yahoo-finance2`

An educational full-stack MERN trading platform featuring a public portal, authentication (JWT + `bcryptjs`), live Yahoo Finance market charting, and an interactive trading dashboard to track holdings, positions, orders, and simulated margin funds.

## Local Development

1. Configure environment files from `.env.example` in `backend/`, `frontend/`, and `dashboard/`.
2. Install dependencies and run each package:
   - **Backend**: `npm --prefix backend install && npm --prefix backend start`
   - **Frontend**: `npm --prefix frontend install && npm --prefix frontend start`
   - **Dashboard**: `npm --prefix dashboard install && npm --prefix dashboard start`
3. Run tests:
   - `npm --prefix backend test`
   - `npm --prefix frontend test -- --watchAll=false`
   - `npm --prefix dashboard test -- --watchAll=false`

## Deployment & Security Checklist

- **Database Security**: Ensure your `MONGO_URI` credentials are kept out of Git and rotated in MongoDB Atlas if ever committed to earlier history.
- **Backend (Render)**:
  - Start command: `npm start` (runs `node server.js`)
  - Required env vars: `MONGO_URI`, `JWT_SECRET`, `FRONTEND_URL`, `DASHBOARD_URL`
- **Frontend (Vercel)**:
  - Required env vars: `REACT_APP_BACKEND_URL`, `REACT_APP_DASHBOARD_URL`
- **Dashboard (Vercel)**:
  - Required env vars: `REACT_APP_BACKEND_URL`, `REACT_APP_FRONTEND_URL`
