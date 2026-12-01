const express = require("express");
const { authenticateToken } = require("../middleware/authMiddleware");
const { createPortfolioController } = require("../controllers/portfolioController");

function createPortfolioRoutes(deps) {
    const router = express.Router();
    const { getAllHoldings, getAllPositions } = createPortfolioController(deps);

    router.get("/allHoldings", authenticateToken, getAllHoldings);
    router.get("/allPositions", authenticateToken, getAllPositions);

    return router;
}

module.exports = { createPortfolioRoutes };
