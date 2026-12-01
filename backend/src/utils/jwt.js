const crypto = require("crypto");

const DEFAULT_DEV_SECRET = "dev-insecure-jwt-secret-change-me";
let warnedMissingSecret = false;

function getJwtSecret() {
    if (process.env.JWT_SECRET) {
        return process.env.JWT_SECRET;
    }
    if (!warnedMissingSecret && process.env.NODE_ENV !== "test") {
        warnedMissingSecret = true;
        console.warn("WARNING: JWT_SECRET is not set in .env; using development fallback secret.");
    }
    return DEFAULT_DEV_SECRET;
}

function base64UrlEncode(input) {
    return Buffer.from(input)
        .toString("base64")
        .replace(/=/g, "")
        .replace(/\+/g, "-")
        .replace(/\//g, "_");
}

function base64UrlDecode(input) {
    const padLength = (4 - (input.length % 4)) % 4;
    const base64 = input.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat(padLength);
    return Buffer.from(base64, "base64").toString("utf8");
}

/**
 * Sign a compact HS256 JWT token with an expiration timestamp.
 */
function signToken(payload, expiresInSeconds = 7 * 24 * 60 * 60) {
    const header = { alg: "HS256", typ: "JWT" };
    const now = Math.floor(Date.now() / 1000);
    const fullPayload = {
        ...payload,
        iat: now,
        exp: now + expiresInSeconds,
    };

    const encodedHeader = base64UrlEncode(JSON.stringify(header));
    const encodedPayload = base64UrlEncode(JSON.stringify(fullPayload));
    const signingInput = `${encodedHeader}.${encodedPayload}`;

    const signature = crypto
        .createHmac("sha256", getJwtSecret())
        .update(signingInput)
        .digest("base64")
        .replace(/=/g, "")
        .replace(/\+/g, "-")
        .replace(/\//g, "_");

    return `${signingInput}.${signature}`;
}

/**
 * Verify an HS256 JWT token using constant-time signature comparison.
 * Returns the decoded payload or null if invalid/expired.
 */
function verifyToken(token) {
    if (!token || typeof token !== "string") {
        return null;
    }
    const parts = token.split(".");
    if (parts.length !== 3) {
        return null;
    }

    const [encodedHeader, encodedPayload, encodedSig] = parts;
    const signingInput = `${encodedHeader}.${encodedPayload}`;
    const expectedSig = crypto
        .createHmac("sha256", getJwtSecret())
        .update(signingInput)
        .digest("base64")
        .replace(/=/g, "")
        .replace(/\+/g, "-")
        .replace(/\//g, "_");

    const sigBuf = Buffer.from(encodedSig);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
        return null;
    }

    try {
        const payload = JSON.parse(base64UrlDecode(encodedPayload));
        if (payload.exp && Math.floor(Date.now() / 1000) >= payload.exp) {
            return null;
        }
        return payload;
    } catch {
        return null;
    }
}

module.exports = { signToken, verifyToken };
