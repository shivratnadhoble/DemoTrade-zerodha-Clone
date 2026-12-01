const { verifyToken } = require("../utils/jwt");

function parseCookieToken(cookieHeader) {
    if (!cookieHeader || typeof cookieHeader !== "string") return null;
    for (const part of cookieHeader.split(";")) {
        const [rawKey, ...rest] = part.trim().split("=");
        if (rawKey === "authToken") {
            return decodeURIComponent(rest.join("="));
        }
    }
    return null;
}

function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization || "";
    const bearerToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;
    const token = bearerToken || parseCookieToken(req.headers.cookie);

    const payload = verifyToken(token);
    if (!payload || !payload.id) {
        return res.status(401).json({ message: "Authentication required" });
    }

    req.user = payload;
    next();
}

module.exports = { authenticateToken, parseCookieToken };
