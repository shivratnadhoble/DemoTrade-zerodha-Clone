import { useState, useEffect, useContext } from "react";
import api from "../services/api";
import GeneralContext from "../context/GeneralContext";
import { VerticalGraph } from "../components/charts/VerticalGraph";

const Holdings = () => {
    const [allHoldings, setAllHoldings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { portfolioVersion } = useContext(GeneralContext);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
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
                    setError(err.response?.data?.message || "Failed to load holdings");
                }
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });
        return () => {
            isMounted = false;
        };
    }, [portfolioVersion]);

    const labels = allHoldings.map((stock) => stock.name);
    const data = {
        labels,
        datasets: [
            {
                label: "Stock Price",
                data: allHoldings.map((stock) => stock.price),
                backgroundColor: "rgba(255, 99, 132, 0.5)",
            },
        ],
    };

    const totalInvestment = allHoldings.reduce(
        (acc, stock) => acc + (Number(stock.avg) || 0) * (Number(stock.qty) || 0),
        0
    );
    const currentValue = allHoldings.reduce(
        (acc, stock) => acc + (Number(stock.price) || 0) * (Number(stock.qty) || 0),
        0
    );
    const totalPnl = currentValue - totalInvestment;
    const totalPnlPct = (totalPnl / (totalInvestment || 1)) * 100;

    return (
        <>
            <h3 className="title">Holdings ({allHoldings.length})</h3>

            {loading && <p className="text-muted">Loading holdings...</p>}
            {error && <p className="status-error">{error}</p>}

            <div className="order-table">
                <table>
                    <thead>
                        <tr>
                            <th>Instrument</th>
                            <th>Qty.</th>
                            <th>Avg. cost</th>
                            <th>LTP</th>
                            <th>Cur. val</th>
                            <th>P&amp;L</th>
                            <th>Net chg.</th>
                            <th>Day chg.</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allHoldings.map((stock, index) => {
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
                                    <td>{stock.name}</td>
                                    <td>{qty}</td>
                                    <td>{avg.toFixed(2)}</td>
                                    <td>{price.toFixed(2)}</td>
                                    <td>{curValue.toFixed(2)}</td>
                                    <td className={profClass}>{pnl.toFixed(2)}</td>
                                    <td className={profClass}>{stock.net || "0.00%"}</td>
                                    <td className={dayClass}>{stock.day || "0.00%"}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="row">
                <div className="col">
                    <h5>
                        {totalInvestment.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        })}
                    </h5>
                    <p>Total investment</p>
                </div>
                <div className="col">
                    <h5>
                        {currentValue.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        })}
                    </h5>
                    <p>Current value</p>
                </div>
                <div className="col">
                    <h5 className={totalPnl >= 0 ? "profit" : "loss"}>
                        {totalPnl.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        })}
                        {" ("}
                        {totalPnlPct.toFixed(2)}%{" )"}
                    </h5>
                    <p>P&amp;L</p>
                </div>
            </div>
            {allHoldings.length > 0 && <VerticalGraph data={data} />}
        </>
    );
};

export default Holdings;
