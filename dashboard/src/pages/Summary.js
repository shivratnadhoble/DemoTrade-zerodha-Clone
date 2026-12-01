import React, { useState, useEffect, useContext } from "react";
import api from "../services/api";
import GeneralContext from "../context/GeneralContext";

const Summary = () => {
    const [allHoldings, setAllHoldings] = useState([]);
    const [margin, setMargin] = useState(4043.10);
    const [error, setError] = useState("");
    const { user, portfolioVersion } = useContext(GeneralContext);

    const userName = user?.fullName || "Investor";

    useEffect(() => {
        let isMounted = true;
        setError("");
        api
            .get("/allHoldings")
            .then((res) => {
                if (isMounted) {
                    setAllHoldings(Array.isArray(res.data) ? res.data : []);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    setError(err.response?.data?.message || "Failed to load portfolio summary");
                }
            });

        const savedMargin = localStorage.getItem("accountMargin");
        if (savedMargin && !Number.isNaN(parseFloat(savedMargin))) {
            setMargin(parseFloat(savedMargin));
        }
        return () => {
            isMounted = false;
        };
    }, [portfolioVersion]);

    const totalInvestment = allHoldings.reduce(
        (acc, stock) => acc + ((Number(stock.avg) || 0) * (Number(stock.qty) || 0)),
        0
    );
    const currentValue = allHoldings.reduce(
        (acc, stock) => acc + ((Number(stock.price) || 0) * (Number(stock.qty) || 0)),
        0
    );
    const pnl = currentValue - totalInvestment;
    const pnlPercent = (pnl / (totalInvestment || 1)) * 100;

    return (
        <div className="summary-container p-4">
            <div className="username mb-5">
                <h6>Hi, {userName}!</h6>
                <hr className="divider" />
            </div>

            {error && <p className="status-error">{error}</p>}

            <div className="row">
                <div className="col">
                    <span>
                        <p>Equity</p>
                    </span>
                    <div className="data d-flex align-items-center justify-content-between mt-3">
                        <div className="first">
                            <h3 className="fw-normal">
                                ₹{margin.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </h3>
                            <p className="text-muted small">Margin available</p>
                        </div>
                        <div className="second text-end">
                            <p className="small mb-0">
                                Margins used <span className="text-dark">0.00</span>
                            </p>
                            <p className="small mb-0">
                                Opening balance <span className="text-dark">₹4,043.10</span>
                            </p>
                        </div>
                    </div>
                    <hr className="divider" />
                </div>

                <div className="col">
                    <span>
                        <p>Holdings ({allHoldings.length})</p>
                    </span>
                    <div className="data d-flex align-items-center justify-content-between mt-3">
                        <div className="first">
                            <h3 className={`fw-normal ${pnl >= 0 ? "profit" : "loss"}`}>
                                {pnl >= 0 ? "+" : ""}
                                {pnl.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                <small style={{ marginLeft: "10px", fontSize: "0.8rem" }}>
                                    {pnl >= 0 ? "+" : ""}{pnlPercent.toFixed(2)}%
                                </small>
                            </h3>
                            <p className="text-muted small">Total P&amp;L</p>
                        </div>
                        <div className="second text-end">
                            <p className="small mb-0">
                                Current Value <span className="text-dark">₹{currentValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                            </p>
                            <p className="small mb-0">
                                Investment <span className="text-dark">₹{totalInvestment.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                            </p>
                        </div>
                    </div>
                    <hr className="divider" />
                </div>
            </div>
        </div>
    );
};

export default Summary;
