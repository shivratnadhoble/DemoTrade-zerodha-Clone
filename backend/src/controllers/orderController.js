const { placeOrderAndSyncHoldings } = require("../services/orderService");

function createOrderController({ OrdersModel, HoldingsModel }) {
    const getAllOrders = async (req, res) => {
        try {
            const orders = await OrdersModel.find({ userId: req.user.id }).sort({ createdAt: -1 });
            res.json(orders);
        } catch (err) {
            console.error("ORDERS ERROR:", err);
            res.status(500).json({ error: "Failed to fetch orders" });
        }
    };

    const createOrder = async (req, res) => {
        try {
            const name = String(req.body?.name || "").trim();
            const qty = Number(req.body?.qty);
            const price = Number(req.body?.price);
            const mode = String(req.body?.mode || "").trim().toUpperCase();

            if (!name || !Number.isFinite(qty) || qty <= 0 || !Number.isFinite(price) || price <= 0) {
                return res.status(400).json({ message: "Valid instrument name, quantity (> 0), and price (> 0) are required" });
            }
            if (mode !== "BUY" && mode !== "SELL") {
                return res.status(400).json({ message: "Order mode must be BUY or SELL" });
            }

            const order = await placeOrderAndSyncHoldings({
                OrdersModel,
                HoldingsModel,
                userId: req.user.id,
                name,
                qty,
                price,
                mode,
            });

            res.status(201).json({ message: "Order created successfully", order });
        } catch (err) {
            console.error("NEW ORDER ERROR:", err);
            res.status(500).json({ message: "Failed to create order" });
        }
    };

    return { getAllOrders, createOrder };
}

module.exports = { createOrderController };
