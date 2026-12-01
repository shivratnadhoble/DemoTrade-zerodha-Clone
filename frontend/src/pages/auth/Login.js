import React, { useState } from "react";
import { Link } from "react-router-dom";
import api, { BACKEND_URL, DASHBOARD_URL } from "../../services/api";
import "./Auth.css";

const Login = () => {
    const [inputValue, setInputValue] = useState({
        email: "",
        password: "",
    });
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { email, password } = inputValue;

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setInputValue({
            ...inputValue,
            [name]: value,
        });
    };

    const handleSuccess = (token) => {
        const params = new URLSearchParams({ token }).toString();
        window.location.href = `${DASHBOARD_URL}?${params}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);
        try {
            const { data } = await api.post("/login", { ...inputValue });
            const { success, message, token } = data;
            if (success && token) {
                handleSuccess(token);
            } else {
                setError(message || "Login failed");
            }
        } catch (err) {
            if (!err.response) {
                setError(`Cannot reach backend server (${BACKEND_URL}). Ensure the backend is running and MongoDB is connected.`);
            } else {
                setError(
                    err.response.data?.message ||
                    err.response.data?.error ||
                    `Login failed (HTTP ${err.response.status})`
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
                <h2>Welcome Back</h2>
                <p className="subtitle">Sign in to your account to continue</p>
                {error && <div className="alert alert-danger py-2 small" role="alert">{error}</div>}
                <form className="auth_form" onSubmit={handleSubmit}>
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
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={password}
                            placeholder="Enter your password"
                            onChange={handleOnChange}
                            required
                        />
                    </div>
                    <button type="submit" className="btn_submit" disabled={isSubmitting}>
                        {isSubmitting ? "Signing In..." : "Sign In"}
                    </button>
                    <div className="auth_footer">
                        <span>New here?</span>
                        <Link to="/signup">Explore more &amp; signup</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
