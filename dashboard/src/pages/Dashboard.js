import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "../components/trading/WatchList";
import GeneralContext from "../context/GeneralContext";
import BuyActionWindow from "../components/trading/BuyActionWindow";

const Dashboard = () => {
    const { isBuyWindowOpen, selectedStockUID } = React.useContext(GeneralContext);
    const [isWatchlistOpenMobile, setIsWatchlistOpenMobile] = useState(false);

    return (
        <div className="dashboard-container">
            <div className="mobile-watchlist-bar">
                <button
                    type="button"
                    className="mobile-watchlist-toggle"
                    onClick={() => setIsWatchlistOpenMobile((prev) => !prev)}
                    aria-expanded={isWatchlistOpenMobile}
                >
                    <span>{isWatchlistOpenMobile ? "Hide Watchlist" : "Show Watchlist & Quick Trade"}</span>
                    <span>{isWatchlistOpenMobile ? "▲" : "▼"}</span>
                </button>
            </div>
            <div className={`watchlist-wrapper ${isWatchlistOpenMobile ? "mobile-open" : ""}`}>
                <WatchList />
            </div>
            <div className="content">
                <Routes>
                    <Route exact path="/" element={<Summary />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/holdings" element={<Holdings />} />
                    <Route path="/positions" element={<Positions />} />
                    <Route path="/funds" element={<Funds />} />
                    <Route path="/apps" element={<Apps />} />
                </Routes>
            </div>
            {isBuyWindowOpen && <BuyActionWindow uid={selectedStockUID} />}
        </div>
    );
};

export default Dashboard;
