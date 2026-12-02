import React from 'react';
import { Link } from 'react-router-dom';

function Stats() {
    return (
        <div className='container p-3'>
            <div className='row p-2 p-md-5 align-items-center'>
                <div className='col-12 col-lg-6 p-3 p-md-5'>
                    <h1 className='fs-2 mb-4 mb-md-5'>Trust with confidence</h1>
                    <h2 className='fs-4'>Customer-first always</h2>
                    <p className='text-muted'>Designed around clarity and speed so learners and investors can explore equity workflows effortlessly.</p>

                    <h2 className='fs-4'>No spam or gimmicks</h2>
                    <p className='text-muted'>No gimmicks, spam, gamification, or annoying push notifications. High quality apps that you use at your pace.</p>

                    <h2 className='fs-4'>The DemoTrade universe</h2>
                    <p className='text-muted'>Not just an app, but a modular ecosystem of simulated portfolio tools, charting, and analytics.</p>

                    <h2 className='fs-4'>Do better with money</h2>
                    <p className='text-muted'>With transparent fee breakdowns and portfolio summaries, we help you track investments clearly.</p>
                </div>
                <div className='col-12 col-lg-6 p-3 p-md-5 text-center'>
                    <img src='/media/images/ecosystem.png' className='img-fluid' style={{ width: "90%" }} alt="Ecosystem Profile" />
                    <div className='d-flex flex-wrap justify-content-center gap-4 mt-3'>
                        <Link to='/product' style={{ textDecoration: "none" }}>
                            Explore our products <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
                        </Link>
                        <Link to='/login' style={{ textDecoration: "none" }}>
                            Try terminal demo <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Stats;
