import React from "react";
import { FRONTEND_URL } from "../services/api";

const ECOSYSTEM_APPS = [
    {
        name: "Portfolio Hub",
        tag: "Reports & Analytics",
        description: "Central dashboard for tradebooks, P&L statements, tax reports, and portfolio insights.",
    },
    {
        name: "Direct Funds",
        tag: "Mutual Funds",
        description: "Zero-commission direct mutual funds delivered directly to your demat account.",
    },
    {
        name: "Market Academy",
        tag: "Market Education",
        description: "In-depth stock market curriculum covering fundamentals, technicals, and derivatives.",
    },
    {
        name: "AlgoFlow",
        tag: "Algo Trading",
        description: "Create, backtest, and simulate trading strategies without writing code.",
    },
    {
        name: "OptiLab",
        tag: "Options",
        description: "Options strategy builder, payoff graphs, and open interest analysis.",
    },
    {
        name: "ThemeBasket",
        tag: "Thematic Baskets",
        description: "Explore curated portfolios of stocks and ETFs built around market themes.",
    },
];

const Apps = () => {
    return (
        <div className="p-4">
            <h3 className="title">DemoTrade Ecosystem Apps</h3>
            <div className="apps-grid">
                {ECOSYSTEM_APPS.map((app) => (
                    <div key={app.name} className="app-card">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <h4 className="app-card-title">{app.name}</h4>
                            <span className="app-card-tag">{app.tag}</span>
                        </div>
                        <p className="text-muted small mb-3">{app.description}</p>
                        <a
                            href={`${FRONTEND_URL}/product`}
                            className="app-card-link"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Explore {app.name} &rarr;
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Apps;
