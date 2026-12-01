import React from "react";
import { Link } from "react-router-dom";

function Team() {
    return (
        <div className="container">
            <div className="row p-3 mt-5 border-top">
                <h1 className="text-center">People</h1>
            </div>

            <div
                className="row p-5 text-muted"
                style={{ lineHeight: "1.8", fontSize: "1.2em" }}
            >
                <div className="col-6 p-5 text-center">
                    <img
                        src="/media/images/founderAvatar.svg"
                        style={{ borderRadius: "100%", width: "50%" }}
                        alt="Demo Founder Avatar"
                    />
                    <h4 className="mt-5">Shivratna Patil</h4>
                    <h6>Founder &amp; Lead Architect (Demo)</h6>
                </div>
                <div className="col-6 p-3">
                    <p>
                        Aarav designed this demo trading platform to showcase modern,
                        low-latency order workflows, transparent fee breakdowns, and
                        intuitive portfolio analytics for retail investors.
                    </p>
                    <p>
                        With a focus on clean engineering and accessible market tools,
                        the platform brings together real-time charting, holdings
                        tracking, and simulated order execution in one place.
                    </p>
                    <p>Building open-source fintech tools and mentoring developers is his focus.</p>
                    <p>
                        Explore{" "}
                        <Link to="/" style={{ textDecoration: "none" }}>Home</Link> /{" "}
                        <Link to="/product" style={{ textDecoration: "none" }}>Products</Link> /{" "}
                        <Link to="/support" style={{ textDecoration: "none" }}>Support</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Team;
