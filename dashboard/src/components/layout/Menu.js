import React, { useState, useContext, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import GeneralContext from "../../context/GeneralContext";
import { FRONTEND_URL } from "../../services/api";

const NAV_ITEMS = [
    { label: "Dashboard", path: "/" },
    { label: "Orders", path: "/orders" },
    { label: "Holdings", path: "/holdings" },
    { label: "Positions", path: "/positions" },
    { label: "Funds", path: "/funds" },
    { label: "Apps", path: "/apps" },
];

const Menu = () => {
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const { user, logout } = useContext(GeneralContext);
    const location = useLocation();
    const profileRef = useRef(null);

    const userData = {
        name: user?.fullName || "User Profile",
        email: user?.email || "Not provided",
        date: user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "New User",
    };

    useEffect(() => {
        setIsProfileDropdownOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        if (!isProfileDropdownOpen) return undefined;

        const handleOutsideClick = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setIsProfileDropdownOpen(false);
            }
        };
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setIsProfileDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [isProfileDropdownOpen]);

    const handleLogout = async () => {
        await logout();
        window.location.href = `${FRONTEND_URL}/login`;
    };

    return (
        <div className="menu-container">
            <div className="menus">
                <ul>
                    {NAV_ITEMS.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <li key={item.path}>
                                <Link style={{ textDecoration: "none" }} to={item.path}>
                                    <p className={isActive ? "menu selected" : "menu"}>
                                        {item.label}
                                    </p>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
                <div ref={profileRef} className="profile-section" style={{ position: "relative", marginLeft: "20px" }}>
                    <button
                        type="button"
                        className="profile profile-trigger"
                        onClick={() => setIsProfileDropdownOpen((prev) => !prev)}
                        aria-expanded={isProfileDropdownOpen}
                        aria-haspopup="true"
                    >
                        <div
                            className="avatar"
                            style={{
                                backgroundColor: "#387ed1",
                                color: "white",
                                borderRadius: "50%",
                                width: "32px",
                                height: "32px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                marginRight: "8px",
                                fontSize: "0.8rem",
                                fontWeight: "bold",
                            }}
                        >
                            {userData.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="username" style={{ margin: 0, fontSize: "0.85rem", fontWeight: 500, color: "#444" }}>
                            {userData.name}
                        </span>
                    </button>

                    {isProfileDropdownOpen && (
                        <div
                            className="profile-dropdown"
                            role="menu"
                            style={{
                                position: "absolute",
                                top: "100%",
                                right: "0",
                                backgroundColor: "white",
                                boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
                                borderRadius: "12px",
                                padding: "20px",
                                zIndex: 2000,
                                minWidth: "250px",
                                marginTop: "15px",
                                border: "1px solid #f0f0f0",
                            }}
                        >
                            <div style={{ textAlign: "center", marginBottom: "15px" }}>
                                <div
                                    style={{
                                        backgroundColor: "#387ed1",
                                        color: "white",
                                        borderRadius: "50%",
                                        width: "50px",
                                        height: "50px",
                                        margin: "0 auto 10px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: "1.2rem",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {userData.name.charAt(0).toUpperCase()}
                                </div>
                                <div style={{ fontWeight: 700, color: "#1a1a2e", fontSize: "1rem" }}>
                                    {userData.name}
                                </div>
                                <div style={{ fontSize: "0.85rem", color: "#666" }}>
                                    {userData.email}
                                </div>
                            </div>

                            <div
                                style={{
                                    padding: "12px 0",
                                    borderTop: "1px solid #eee",
                                    borderBottom: "1px solid #eee",
                                    marginBottom: "15px",
                                    textAlign: "center",
                                    fontSize: "0.8rem",
                                    color: "#888",
                                }}
                            >
                                Member since: <span style={{ color: "#444", fontWeight: 500 }}>{userData.date}</span>
                            </div>

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="btn-logout"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Menu;
