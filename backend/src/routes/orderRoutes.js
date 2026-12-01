const express = require("express");
const { authenticateToken } = require("../middleware/authMiddleware");
const { createOrderController } = require("../controllers/orderController");

function createOrderRoutes(deps) {
    const router = express.Router();
    const { getAllOrders, createOrder } = createOrderController(deps);

    router.get("/allOrders", authenticateToken, getAllOrders);
    router.post("/newOrder", authenticateToken, createOrder);

    return router;
}

module.exports = { createOrderRoutes };
