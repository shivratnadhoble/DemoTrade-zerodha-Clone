import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { BACKEND_URL } from "../../services/api";
import "./Auth.css";

const Signup = () => {
    const [inputValue, setInputValue] = useState({
        email: "",
        password: "",
        username: "",
        fullName: "",
    });
    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { email, password, username, fullName } = inputValue;
    const navigate = useNavigate();

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setInputValue({
            ...inputValue,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMsg("");
        setIsSubmitting(true);
        try {
            const { data } = await api.post("/signup", { ...inputValue });
            const { success, message } = data;
            if (success) {
                setSuccessMsg(message || "Account created! Redirecting to login...");
                setTimeout(() => navigate("/login"), 800);
            } else {
                setError(message || "Signup failed");
            }
        } catch (err) {
            if (!err.response) {
                setError(`Cannot reach backend server (${BACKEND_URL}). Ensure the backend is running and MongoDB is connected.`);
            } else {
                setError(
                    err.response.data?.message ||
                    err.response.data?.error ||
                    `Signup failed (HTTP ${err.response.status})`
                );
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="auth_page">
            <div className="form_container">
                <div className="logo_header">
                    <img src="/media/images/logo.svg" alt="Demo Logo" />
                </div>
                <h2>Create Account</h2>
                <p className="subtitle">Join thousands of smart investors today</p>
                {error && <div className="alert alert-danger py-2 small" role="alert">{error}</div>}
                {successMsg && <div className="alert alert-success py-2 small" role="status">{successMsg}</div>}
                <form className="auth_form" onSubmit={handleSubmit}>
                    <div className="input_group">
                        <label htmlFor="fullName">Full Name</label>
                        <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            value={fullName}
                            placeholder="e.g. John Doe"
                            onChange={handleOnChange}
                            required
                        />
                    </div>
                    <div className="input_group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={email}
                            placeholder="name@example.com"
                            onChange={handleOnChange}
                            required
                        />
                    </div>
                    <div className="input_group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={username}
                            placeholder="choose a unique username"
                            onChange={handleOnChange}
                            required
                        />
                    </div>
                    <div className="input_group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={password}
                            placeholder="at least 6 characters"
                            onChange={handleOnChange}
                            required
                            minLength={6}
                        />
                    </div>
                    <button type="submit" className="btn_submit" disabled={isSubmitting}>
                        {isSubmitting ? "Creating Account..." : "Get Started"}
                    </button>
                    <div className="auth_footer">
                        <span>Already have an account?</span>
                        <Link to="/login">Login here</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signup;
