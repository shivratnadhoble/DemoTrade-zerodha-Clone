import React from 'react';
import Hero from './Hero';
import Brokerage from './Brokerage';
import OpenAccount from '../../components/common/OpenAccount';

function PricingPage() {
    return (
        <>
            <Hero />
            <Brokerage />
            <OpenAccount />
        </>
    );
}

export default PricingPage;