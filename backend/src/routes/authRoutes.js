const express = require("express");
const { authenticateToken } = require("../middleware/authMiddleware");
const { createAuthController } = require("../controllers/authController");

function createAuthRoutes(deps) {
    const router = express.Router();
    const { signup, login, logout, getMe } = createAuthController(deps);

    router.post("/signup", signup);
    router.post("/login", login);
    router.post("/logout", logout);
    router.get("/me", authenticateToken, getMe);

    return router;
}

module.exports = { createAuthRoutes };
