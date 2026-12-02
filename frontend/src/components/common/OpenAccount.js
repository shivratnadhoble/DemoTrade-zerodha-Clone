import React from 'react';
import { Link } from 'react-router-dom';

function OpenAccount() {
    return (
        <div className='container p-3 p-md-5 mb-4 mb-md-5'>
            <div className='row text-center'>
                <h1 className='mt-3 mt-md-5 mb-3'>Open a DemoTrade account</h1>
                <p className='mb-4 text-muted fs-5'>
                    Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
                    F&amp;O trades.
                </p>
                <Link
                    to="/signup"
                    className='btn btn-primary fs-5 mb-4 mb-md-5 responsive-cta-btn'
                >
                    Sign up Now
                </Link>
            </div>
        </div>
    );
}

export default OpenAccount;