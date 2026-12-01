import React, { useState, useEffect } from "react";
import { FRONTEND_URL } from "../services/api";

const Funds = () => {
    const [margin, setMargin] = useState(4043.10);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showWithdrawModal, setShowWithdrawModal] = useState(false);
    const [amount, setAmount] = useState("");
    const [modalError, setModalError] = useState("");

    useEffect(() => {
        const savedMargin = localStorage.getItem("accountMargin");
        if (savedMargin && !Number.isNaN(parseFloat(savedMargin))) {
            setMargin(parseFloat(savedMargin));
        }
    }, []);

    const closeModals = () => {
        setShowAddModal(false);
        setShowWithdrawModal(false);
        setModalError("");
        setAmount("");
    };

    useEffect(() => {
        if (!showAddModal && !showWithdrawModal) return undefined;
        const onKeyDown = (event) => {
            if (event.key === "Escape") {
                closeModals();
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [showAddModal, showWithdrawModal]);

    const handleTransaction = (type) => {
        const val = parseFloat(amount);
        if (Number.isNaN(val) || val <= 0) {
            setModalError("Please enter an amount greater than 0.");
            return;
        }

        let newMargin = margin;
        if (type === "ADD") {
            newMargin += val;
        } else {
            if (val > margin) {
                setModalError("Insufficient funds!");
                return;
            }
            newMargin -= val;
        }

        setMargin(newMargin);
        localStorage.setItem("accountMargin", newMargin.toFixed(2));
        closeModals();
    };

    const handleOpenAccount = () => {
        window.location.href = `${FRONTEND_URL}/signup`;
    };

    return (
        <div className="container mt-4 p-4">
            <div className="funds-header p-4 mb-4 bg-light rounded border d-flex justify-content-between align-items-center">
                <div>
                    <h5 className="mb-1" style={{ fontWeight: 400 }}>Instant fund transfers with UPI</h5>
                    <p className="text-muted small mb-0">Add or withdraw cash directly from your linked bank account.</p>
                </div>
                <div className="d-flex gap-4">
                    <button
                        onClick={() => {
                            setModalError("");
                            setShowAddModal(true);
                        }}
                        className="btn btn-green px-4"
                    >
                        Add funds
                    </button>
                    <button
                        onClick={() => {
                            setModalError("");
                            setShowWithdrawModal(true);
                        }}
                        className="btn btn-blue px-4"
                    >
                        Withdraw
                    </button>
                </div>
            </div>

            <div className="row mt-0">
                <div className="col-lg-6">
                    <div className="card border-0 shadow-sm p-4">
                        <div className="d-flex justify-content-between border-bottom pb-2 mb-3">
                            <h6 className="mb-0 text-muted">Equity Balance</h6>
                        </div>
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <p className="mb-0">Available margin</p>
                            <h2 className="mb-0 fw-normal" style={{ color: "#4caf50" }}>
                                ₹{margin.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </h2>
                        </div>
                        <div className="fund-details">
                            <DetailRow label="Used margin" value="0.00" />
                            <DetailRow
                                label="Available cash"
                                value={margin.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            />
                            <DetailRow label="Opening Balance" value="4,043.10" />
                            <DetailRow label="Payin" value="0.00" />
                        </div>
                    </div>
                </div>

                <div className="col-lg-6 text-center">
                    <div className="commodity p-5 bg-light rounded border">
                        <p className="mb-4">You don't have a commodity account</p>
                        <button onClick={handleOpenAccount} className="btn btn-blue p-3 px-5">
                            Open Account
                        </button>
                    </div>
                </div>
            </div>

            {(showAddModal || showWithdrawModal) && (
                <div className="modal-overlay">
                    <div
                        className="modal-content shadow"
                        role="dialog"
                        aria-modal="true"
                        aria-label={showAddModal ? "Add Funds" : "Withdraw Funds"}
                    >
                        <div className="modal-header">
                            <h5 className="fw-normal">{showAddModal ? "Add Funds" : "Withdraw Funds"}</h5>
                            <button
                                className="btn-close"
                                onClick={closeModals}
                                style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer" }}
                            >
                                &times;
                            </button>
                        </div>
                        <label className="small text-muted mb-2">Enter Amount (₹)</label>
                        <input
                            type="number"
                            className="input-field mb-3"
                            autoFocus
                            placeholder="e.g. 5000"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                        {modalError && <p className="status-error">{modalError}</p>}
                        <div className="modal-footer">
                            <button className="btn btn-light border" onClick={closeModals}>
                                Cancel
                            </button>
                            <button
                                className={`btn ${showAddModal ? "btn-green" : "btn-blue"}`}
                                onClick={() => handleTransaction(showAddModal ? "ADD" : "WITHDRAW")}
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const DetailRow = ({ label, value }) => (
    <div className="d-flex justify-content-between py-2 border-bottom">
        <span className="text-muted small">{label}</span>
        <span className="small">₹{value}</span>
    </div>
);

export default Funds;
