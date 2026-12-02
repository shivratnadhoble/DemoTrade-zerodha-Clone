import React from 'react';

function Awards() {
    return (
        <div className='container mt-4 mt-md-5'>
            <div className='row align-items-center'>
                <div className='col-12 col-lg-6 p-3 p-md-5 text-center'>
                    <img src='/media/images/largestBroker.svg' className='img-fluid' alt='Largest Broker Badge' />
                </div>
                <div className='col-12 col-lg-6 p-3 p-md-5 mt-2 mt-lg-5'>
                    <h1>Built for modern retail trading</h1>
                    <p className='mb-4 mb-md-5'>DemoTrade simulates full-stack order routing, portfolio tracking, and market analytics across:</p>
                    <div className='row'>
                        <div className='col-12 col-sm-6'>
                            <ul>
                                <li>
                                    <p>Futures and Options</p>
                                </li>
                                <li>
                                    <p>Commodity derivatives</p>
                                </li>
                                <li>
                                    <p>Currency derivatives</p>
                                </li>
                            </ul>
                        </div>
                        <div className='col-12 col-sm-6'>
                            <ul>
                                <li>
                                    <p>Stocks &amp; IPOs</p>
                                </li>
                                <li>
                                    <p>Direct mutual funds</p>
                                </li>
                                <li>
                                    <p>Bonds and Govt. Securities</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <img src='/media/images/demoPressHighlights.svg' className='img-fluid' alt='Platform Highlights' style={{ width: "90%" }} />
                </div>
            </div>
        </div>
    );
}

export default Awards;