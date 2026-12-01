const express = require("express");
const { createStockController } = require("../controllers/stockController");

function createStockRoutes(deps) {
    const router = express.Router();
    const { getStock } = createStockController(deps);

    router.get("/stock/:symbol", getStock);

    return router;
}

module.exports = { createStockRoutes };
