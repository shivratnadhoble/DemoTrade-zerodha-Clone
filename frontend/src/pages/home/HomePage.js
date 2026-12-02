import React from 'react';
import Hero from './Hero';
import Awards from './Awards';
import Stats from './Stats';
import Pricing from './Pricing';
import Education from './Education';

import OpenAccount from '../../components/common/OpenAccount';
import StockChart from '../../components/charts/StockChart';

function HomePage() {
    return (
        <>
            <Hero />
            <div className="container mt-4 mt-md-5 mb-4 mb-md-5 p-3 p-md-5 bg-light border rounded">
                <h2 className="text-center mb-4" style={{ fontWeight: 300 }}>Market Snapshot: Reliance Industries</h2>
                <StockChart symbol="RELIANCE.NS" />
            </div>
            <Awards />
            <Stats />
            <Pricing />
            <Education />
            <OpenAccount />
        </>
    );
}

export default HomePage;
