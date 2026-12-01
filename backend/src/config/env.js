const normalizeOrigin = (url) => (url ? url.trim().replace(/\/+$/, "") : "");

const ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
    "https://zerodha-clone-stock-2.onrender.com",
    normalizeOrigin(process.env.FRONTEND_URL),
    normalizeOrigin(process.env.DASHBOARD_URL),
].filter(Boolean);

module.exports = { ALLOWED_ORIGINS, normalizeOrigin };
