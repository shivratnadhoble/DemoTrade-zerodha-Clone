import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
    return (
        <div className='container p-3 p-md-5 mb-4 mb-md-5'>
            <div className='row text-center'>
                <img src='/media/images/homeHero.png' alt='DemoTrade hero banner' className='img-fluid mb-4 mb-md-5' />
                <h1 className='mt-3 mt-md-5 display-4'>Invest in Everything</h1>
                <p className='fs-5 text-muted mb-4'>Online platform to invest in stocks, derivatives, mutual funds, and more </p>
                <Link 
                    to="/signup" 
                    className='btn btn-primary fs-5 mb-4 mb-md-5 responsive-cta-btn'
                >
                    Signup Now
                </Link>
            </div>
        </div>
    );
}

export default Hero;