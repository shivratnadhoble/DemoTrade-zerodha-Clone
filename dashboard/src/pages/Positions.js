import React, { useState, useEffect, useContext } from "react";
import api from "../services/api";
import GeneralContext from "../context/GeneralContext";
import { positions as fallbackPositions } from "../data/mockData";

const Positions = () => {
    const [positions, setPositions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { portfolioVersion } = useContext(GeneralContext);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        setError("");
        api
            .get("/allPositions")
            .then((res) => {
                if (isMounted) {
                    const rows = Array.isArray(res.data) && res.data.length > 0
                        ? res.data
                        : fallbackPositions;
                    setPositions(rows);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    setError(err.response?.data?.message || "Failed to load positions from server; showing demo data");
                    setPositions(fallbackPositions);
                }
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });
        return () => {
            isMounted = false;
        };
    }, [portfolioVersion]);

    return (
        <>
            <h3 className="title">Positions ({positions.length})</h3>

            {loading && <p className="text-muted">Loading positions...</p>}
            {error && <p className="status-error">{error}</p>}

            <div className="order-table">
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Instrument</th>
                            <th>Qty.</th>
                            <th>Avg.</th>
                            <th>LTP</th>
                            <th>P&amp;L</th>
                            <th>Chg.</th>
                        </tr>
                    </thead>
                    <tbody>
                        {positions.map((stock, index) => {
                            const qty = Number(stock.qty) || 0;
                            const avg = Number(stock.avg) || 0;
                            const price = Number(stock.price) || 0;
                            const curValue = price * qty;
                            const pnl = curValue - avg * qty;
                            const profClass = pnl >= 0.0 ? "profit" : "loss";
                            const isDayLoss =
                                typeof stock.isLoss === "boolean"
                                    ? stock.isLoss
                                    : String(stock.day || "").trim().startsWith("-");
                            const dayClass = isDayLoss ? "loss" : "profit";

                            return (
                                <tr key={stock._id || stock.name || index}>
                                    <td>{stock.product}</td>
                                    <td>{stock.name}</td>
                                    <td>{qty}</td>
                                    <td>{avg.toFixed(2)}</td>
                                    <td>{price.toFixed(2)}</td>
                                    <td className={profClass}>{pnl.toFixed(2)}</td>
                                    <td className={dayClass}>{stock.day}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default Positions;
