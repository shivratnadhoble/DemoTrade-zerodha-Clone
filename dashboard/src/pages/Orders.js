import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import GeneralContext from "../context/GeneralContext";

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { portfolioVersion } = useContext(GeneralContext);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        setError("");
        api
            .get("/allOrders")
            .then((res) => {
                if (isMounted) {
                    setOrders(Array.isArray(res.data) ? res.data : []);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    setError(err.response?.data?.message || "Failed to load orders");
                }
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });
        return () => {
            isMounted = false;
        };
    }, [portfolioVersion]);

    if (loading) {
        return <p className="text-muted">Loading orders...</p>;
    }

    if (error) {
        return <p className="status-error">{error}</p>;
    }

    if (orders.length === 0) {
        return (
            <div className="orders">
                <div className="no-orders">
                    <p>You haven't placed any orders today</p>

                    <Link to="/" className="btn btn-blue">
                        Get started
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <>
            <h3 className="title">Orders ({orders.length})</h3>
            <div className="order-table">
                <table>
                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>Type</th>
                            <th>Instrument</th>
                            <th>Qty.</th>
                            <th>Price</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order, index) => {
                            const qty = Number(order.qty) || 0;
                            const price = Number(order.price) || 0;
                            const isBuy = String(order.mode || "").toUpperCase() === "BUY";
                            return (
                                <tr key={order._id || index}>
                                    <td>
                                        {order.createdAt
                                            ? new Date(order.createdAt).toLocaleString()
                                            : "Just now"}
                                    </td>
                                    <td>
                                        <span className={`order-badge ${isBuy ? "buy-badge" : "sell-badge"}`}>
                                            {order.mode}
                                        </span>
                                    </td>
                                    <td>{order.name}</td>
                                    <td>{qty}</td>
                                    <td>₹{price.toFixed(2)}</td>
                                    <td>₹{(qty * price).toFixed(2)}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default Orders;
