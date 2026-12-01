import React from "react";

import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductPage() {
    return (
        <>
            <Hero />

            {/* Product 1: Image LEFT, Text RIGHT */}
            <LeftSection
                imageURL="/media/images/demoTerminal.svg"
                productName="TradePulse"
                productDescription="Our fast flagship demo trading terminal with market data snapshots, interactive charts, an elegant UI, and simulated order execution."
                tryDemo="/login"
                learnMore="/pricing"
                googlePlay="/signup"
                appStore="/signup"
            />

            {/* Product 2: Text LEFT, Image RIGHT */}
            <RightSection
                imageURL="/media/images/demoAnalytics.svg"
                productName="Portfolio Hub"
                productDescription="The central dashboard for your DemoTrade account. Gain insights into your trades, holdings, and positions with visualisations."
                learnMore="/login"
            />

            {/* Product 3: Image LEFT, Text RIGHT */}
            <LeftSection
                imageURL="/media/images/demoMutualFunds.svg"
                productName="Direct Funds"
                productDescription="Explore commission-free direct mutual fund workflows and SIP tracking in a unified portfolio view."
                tryDemo="/signup"
                learnMore="/pricing"
                googlePlay="/signup"
                appStore="/signup"
            />

            {/* Product 4: Text LEFT, Image RIGHT */}
            <RightSection
                imageURL="/media/images/demoApi.svg"
                productName="Open Trade API"
                productDescription="Simple HTTP/JSON REST APIs powering watchlists, market history charts, and simulated order execution."
                learnMore="/support"
            />

            {/* Product 5: Image LEFT, Text RIGHT */}
            <LeftSection
                imageURL="/media/images/demoAcademy.svg"
                productName="Market Academy"
                productDescription="An easy-to-grasp collection of stock market lessons broken down into concise modules to help you learn on the go."
                tryDemo="/signup"
                learnMore="/support"
            />

            <p className="text-center mt-5 mb-5">
                Want to know more about our technology stack? Explore the DemoTrade architecture.
            </p>
            <Universe />
        </>
    );
}

export default ProductPage;
