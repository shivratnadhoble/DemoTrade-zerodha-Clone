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
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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
        setIsMobileMenuOpen(false);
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
                <button
                    type="button"
                    className="mobile-menu-toggle"
                    onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                    aria-expanded={isMobileMenuOpen}
                    aria-label="Toggle navigation menu"
                >
                    <span className="hamburger-line" />
                    <span className="hamburger-line" />
                    <span className="hamburger-line" />
                </button>

                <ul className={isMobileMenuOpen ? "nav-list open" : "nav-list"}>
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

                <div ref={profileRef} className="profile-section">
                    <button
                        type="button"
                        className="profile profile-trigger"
                        onClick={() => setIsProfileDropdownOpen((prev) => !prev)}
                        aria-expanded={isProfileDropdownOpen}
                        aria-haspopup="true"
                    >
                        <div className="avatar profile-avatar-sm">
                            {userData.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="username">{userData.name}</span>
                    </button>

                    {isProfileDropdownOpen && (
                        <div className="profile-dropdown" role="menu">
                            <div style={{ textAlign: "center", marginBottom: "15px" }}>
                                <div className="profile-avatar-lg">
                                    {userData.name.charAt(0).toUpperCase()}
                                </div>
                                <div style={{ fontWeight: 700, color: "#1a1a2e", fontSize: "1rem" }}>
                                    {userData.name}
                                </div>
                                <div style={{ fontSize: "0.85rem", color: "#666", wordBreak: "break-word" }}>
                                    {userData.email}
                                </div>
                            </div>

                            <div className="profile-meta">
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
