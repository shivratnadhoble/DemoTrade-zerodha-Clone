import React, { useContext } from "react";

import Dashboard from "./Dashboard";
import TopBar from "../components/layout/TopBar";
import GeneralContext from "../context/GeneralContext";
import { FRONTEND_URL } from "../services/api";

const Home = () => {
    const { authLoading, isAuthenticated } = useContext(GeneralContext);

    if (authLoading) {
        return (
            <div className="auth-gate">
                <div className="auth-gate-card">
                    <p>Verifying session...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <div className="auth-gate">
                <div className="auth-gate-card">
                    <h3>Session Required</h3>
                    <p>Please sign in from the DemoTrade portal to access your trading dashboard.</p>
                    <a className="btn btn-blue" href={`${FRONTEND_URL}/login`}>
                        Go to Login
                    </a>
                </div>
            </div>
        );
    }

    return (
        <>
            <TopBar />
            <Dashboard />
        </>
    );
};

export default Home;
