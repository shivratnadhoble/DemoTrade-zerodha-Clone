const express = require("express");
const cors = require("cors");

const { ALLOWED_ORIGINS } = require("./config/env");
const { securityHeaders, errorHandler } = require("./middleware/errorHandler");
const { getStockData: defaultGetStockData } = require("./services/stockService");

const { HoldingsModel: DefaultHoldingsModel } = require("./models/Holding");
const { PositionsModel: DefaultPositionsModel } = require("./models/Position");
const { OrdersModel: DefaultOrdersModel } = require("./models/Order");
const DefaultUser = require("./models/User");

const { createAuthRoutes } = require("./routes/authRoutes");
const { createStockRoutes } = require("./routes/stockRoutes");
const { createPortfolioRoutes } = require("./routes/portfolioRoutes");
const { createOrderRoutes } = require("./routes/orderRoutes");

function createApp(deps = {}) {
    const HoldingsModel = deps.HoldingsModel || DefaultHoldingsModel;
    const PositionsModel = deps.PositionsModel || DefaultPositionsModel;
    const OrdersModel = deps.OrdersModel || DefaultOrdersModel;
    const User = deps.User || DefaultUser;
    const getStockData = deps.getStockData || defaultGetStockData;

    const app = express();

    app.use(securityHeaders);
    app.use(cors({
        origin: ALLOWED_ORIGINS,
        credentials: true,
    }));
    app.use(express.json());

    if (process.env.NODE_ENV !== "test") {
        app.use((req, res, next) => {
            console.log(`>>> ${req.method} ${req.url}`);
            next();
        });
    }

    app.get("/", (req, res) => {
        res.send("Backend is running");
    });

    app.use(createStockRoutes({ getStockData }));
    app.use(createAuthRoutes({ User }));
    app.use(createPortfolioRoutes({ HoldingsModel, PositionsModel }));
    app.use(createOrderRoutes({ OrdersModel, HoldingsModel }));

    app.use(errorHandler);

    return app;
}

module.exports = { createApp };
