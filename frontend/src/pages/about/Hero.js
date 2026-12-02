import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
    return (
        <div className="container">
            <div className="row p-3 p-md-5 mt-3 mt-md-5 mb-3 mb-md-5">
                <h1 className="fs-2 text-center">
                    We built a clean, transparent trading simulation.<br />
                    Exploring modern web architecture for capital markets.
                </h1>
            </div>

            <div
                className="row p-2 p-md-5 mt-3 mt-md-5 border-top text-muted"
                style={{ lineHeight: "1.8", fontSize: "1.1em" }}
            >
                <div className="col-12 col-lg-6 p-3 p-md-5">
                    <p>
                        DemoTrade started as an engineering showcase aimed at removing
                        complexity from retail trading interfaces in terms of speed,
                        clarity, and transparent fee breakdowns.
                    </p>
                    <p>
                        Our modular MERN architecture combines a responsive React web
                        portal, an interactive trading dashboard, and a REST API backed
                        by MongoDB.
                    </p>
                    <p>
                        Users can explore historical market trends, manage simulated
                        holdings and positions, and test buy/sell workflows in a safe
                        environment.
                    </p>
                </div>

                <div className="col-12 col-lg-6 p-3 p-md-5">
                    <p>
                        In addition, we include educational resources and transparent
                        brokerage breakdowns to help learners understand market mechanics.
                    </p>
                    <p>
                        <Link to="/product" style={{ textDecoration: "none" }}>
                            DemoTrade Labs
                        </Link>, our experimental product suite, demonstrates modular
                        tools for portfolio analytics, watchlists, and charting.
                    </p>
                    <p>
                        Catch up on platform capabilities across our product showcase or
                        create a demo account to try out the trading dashboard.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Hero;
