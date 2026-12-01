import { useState, useContext, useEffect } from "react";
import api from "../../services/api";
import GeneralContext from "../../context/GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid }) => {
  const { closeBuyWindow, orderMode, refreshPortfolio } = useContext(GeneralContext);
  const [stockQuantity, setStockQuantity] = useState("1");
  const [stockPrice, setStockPrice] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      closeBuyWindow();
    }, 300);
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsVisible(false);
        setTimeout(() => closeBuyWindow(), 300);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeBuyWindow]);

  const handlePlaceOrder = async () => {
    const qty = Number(stockQuantity);
    const price = Number(stockPrice);
    if (!Number.isFinite(qty) || qty <= 0 || !Number.isFinite(price) || price <= 0) {
      setError("Please enter valid quantity (> 0) and price (> 0)");
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      await api.post("/newOrder", {
        name: uid,
        qty,
        price,
        mode: orderMode,
      });
      refreshPortfolio();
      handleClose();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isBuyMode = orderMode === "BUY";
  const marginAmount = (Number(stockQuantity) || 0) * (Number(stockPrice) || 0);

  return (
    <div className={`order-window-wrapper ${isVisible ? "visible" : ""}`}>
      <div className="order-backdrop" onClick={handleClose} />

      <div
        className={`order-window ${isBuyMode ? "buy-active" : "sell-active"}`}
        role="dialog"
        aria-modal="true"
        aria-label={`${isBuyMode ? "Buy" : "Sell"} ${uid} order`}
      >
        <div className="order-header">
          <p>{isBuyMode ? "Buy" : "Sell"} {uid} x {stockQuantity || 0} Qty</p>
          <span className="order-price">₹{stockPrice || "0.00"}</span>
        </div>

        <div className="order-inputs">
          <div className="input-group">
            <label htmlFor="order-qty">Qty.</label>
            <input
              id="order-qty"
              type="number"
              min="1"
              value={stockQuantity}
              onChange={(e) => setStockQuantity(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label htmlFor="order-price">Price</label>
            <input
              id="order-price"
              type="number"
              min="0.05"
              step="0.05"
              value={stockPrice}
              onChange={(e) => setStockPrice(e.target.value)}
            />
          </div>
        </div>

        {error && <p className="order-error">{error}</p>}

        <div className="order-footer">
          <div className="margin-info">
            <span>Margin Required</span>
            <span>₹{marginAmount.toFixed(2)}</span>
          </div>
          <div className="action-buttons">
            <button className="btn-main" onClick={handlePlaceOrder} disabled={isSubmitting}>
              {isSubmitting ? "Placing..." : isBuyMode ? "Buy" : "Sell"}
            </button>
            <button className="btn-cancel" onClick={handleClose} disabled={isSubmitting}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
