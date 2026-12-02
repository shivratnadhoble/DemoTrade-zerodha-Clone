import React from 'react';

function Education() {
    return (
        <div className='container mt-4 mt-md-5'>
            <div className='row align-items-center g-4'>
                <div className='col-12 col-lg-6 text-center'>
                    <img src='/media/images/education.svg' className='img-fluid' style={{ width: "70%" }} alt="Education Illustration" />
                </div>
                <div className='col-12 col-lg-6'>
                    <h1 className='mb-3 fs-2'>Free and open market education</h1>
                    <p className='mt-4 mt-md-5'>DemoTrade Academy is an open stock market learning guide covering everything from basics to advanced trading.</p>
                    <a href='/product' style={{ textDecoration: "none" }}>Market Academy <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>

                    <p className='mt-4 mt-md-5'>MarketQ&amp;A, a community knowledge base for your trading and investment queries.</p>
                    <a href='/support' style={{ textDecoration: "none" }}>MarketQ&amp;A <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
            </div>
        </div>
    );
}

export default Education;