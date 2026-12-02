import { useState, useContext } from "react";
import GeneralContext from "../../context/GeneralContext";
import { Tooltip, Grow } from "@mui/material";
import {
    BarChartOutlined,
    KeyboardArrowDown,
    KeyboardArrowUp,
    MoreHoriz,
} from "@mui/icons-material";

import { watchlist } from "../../data/mockData";
import { DoughnutChart } from "../charts/DoughnutChart";

const WatchList = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedAnalyticsStock, setSelectedAnalyticsStock] = useState(null);

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredWatchlist = watchlist.filter((stock) =>
        stock.name.toLowerCase().includes(normalizedQuery)
    );

    const data = {
        labels: filteredWatchlist.map((subArray) => subArray.name),
        datasets: [
            {
                label: "Price",
                data: filteredWatchlist.map((stock) => stock.price),
                backgroundColor: [
                    "rgba(255, 99, 132, 0.5)",
                    "rgba(54, 162, 235, 0.5)",
                    "rgba(255, 206, 86, 0.5)",
                    "rgba(75, 192, 192, 0.5)",
                    "rgba(153, 102, 255, 0.5)",
                    "rgba(255, 159, 64, 0.5)",
                ],
                borderColor: [
                    "rgba(255, 99, 132, 1)",
                    "rgba(54, 162, 235, 1)",
                    "rgba(255, 206, 86, 1)",
                    "rgba(75, 192, 192, 1)",
                    "rgba(153, 102, 255, 1)",
                    "rgba(255, 159, 64, 1)",
                ],
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="watchlist-container">
            <div className="search-container">
                <input
                    type="text"
                    name="search"
                    id="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
                    className="search"
                />
                <span className="counts">{filteredWatchlist.length} / 50</span>
            </div>

            {selectedAnalyticsStock && (
                <div className="watchlist-analytics-card">
                    <div>
                        <strong>{selectedAnalyticsStock.name}</strong>
                        <span className="small text-muted" style={{ marginLeft: "8px" }}>
                            LTP: ₹{selectedAnalyticsStock.price} ({selectedAnalyticsStock.percent})
                        </span>
                    </div>
                    <button
                        type="button"
                        className="btn-close-inline"
                        onClick={() => setSelectedAnalyticsStock(null)}
                        aria-label="Close stock details"
                    >
                        &times;
                    </button>
                </div>
            )}

            <ul className="list">
                {filteredWatchlist.length === 0 ? (
                    <li className="text-muted small">No instruments matching "{searchQuery}"</li>
                ) : (
                    filteredWatchlist.map((stock) => (
                        <WatchListItem
                            stock={stock}
                            key={stock.name}
                            onInspect={() => setSelectedAnalyticsStock(stock)}
                        />
                    ))
                )}
            </ul>

            {filteredWatchlist.length > 0 && (
                <div className="watchlist-chart-wrap">
                    <DoughnutChart data={data} />
                </div>
            )}
        </div>
    );
};

export default WatchList;

const WatchListItem = ({ stock, onInspect }) => {
    const [showWatchlistActions, setShowWatchlistActions] = useState(false);

    return (
        <li
            onMouseEnter={() => setShowWatchlistActions(true)}
            onMouseLeave={() => setShowWatchlistActions(false)}
        >
            <div className="item">
                <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
                <div className="itemInfo">
                    <span className="percent">{stock.percent}</span>
                    {stock.isDown ? (
                        <KeyboardArrowDown className="down" />
                    ) : (
                        <KeyboardArrowUp className="up" />
                    )}
                    <span className="price">{stock.price}</span>
                </div>
            </div>
            {showWatchlistActions && <WatchListActions uid={stock.name} onInspect={onInspect} />}
        </li>
    );
};

const WatchListActions = ({ uid, onInspect }) => {
    const generalContext = useContext(GeneralContext);

    return (
        <span className="actions">
            <span>
                <Tooltip
                    title="Buy (B)"
                    placement="top"
                    arrow
                    TransitionComponent={Grow}
                >
                    <button
                        type="button"
                        className="buy"
                        onClick={() => generalContext.openBuyWindow(uid, "BUY")}
                    >
                        Buy
                    </button>
                </Tooltip>
                <Tooltip
                    title="Sell (S)"
                    placement="top"
                    arrow
                    TransitionComponent={Grow}
                >
                    <button
                        type="button"
                        className="sell"
                        onClick={() => generalContext.openBuyWindow(uid, "SELL")}
                    >
                        Sell
                    </button>
                </Tooltip>
                <Tooltip
                    title="Analytics (A)"
                    placement="top"
                    arrow
                    TransitionComponent={Grow}
                >
                    <button type="button" className="action" onClick={onInspect}>
                        <BarChartOutlined className="icon" />
                    </button>
                </Tooltip>
                <Tooltip
                    title="Details"
                    placement="top"
                    arrow
                    TransitionComponent={Grow}
                >
                    <button type="button" className="action" onClick={onInspect}>
                        <MoreHoriz className="icon" />
                    </button>
                </Tooltip>
            </span>
        </span>
    );
};
