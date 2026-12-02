import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
            <div className='container border-top mt-5'>
                <div className='row mt-5 g-4'>
                    <div className='col-12 col-sm-6 col-lg-3'>
                        <img src='/media/images/logo.svg' style={{ width: "160px", maxWidth: "100%" }} alt="Demo Logo" />
                        <p className='mt-3'>
                            &copy; 2026 DemoTrade Educational Project. Simulated trading demo only.
                        </p>
                        <div className='d-flex gap-3'>
                            <i className="fa-brands fa-twitter"></i>
                            <i className="fa-brands fa-facebook"></i>
                            <i className="fa-brands fa-instagram"></i>
                            <i className="fa-brands fa-linkedin"></i>
                            <i className="fa-brands fa-telegram"></i>
                        </div>
                    </div>
                    <div className='col-12 col-sm-6 col-lg-3'>
                        <p className='text-muted' style={{ fontSize: "20px" }}>Company</p>
                        <Link to="/about" className='d-block text-muted text-decoration-none mb-2'>About</Link>
                        <Link to="/product" className='d-block text-muted text-decoration-none mb-2'>Products</Link>
                        <Link to="/pricing" className='d-block text-muted text-decoration-none mb-2'>Pricing</Link>
                        <Link to="/signup" className='d-block text-muted text-decoration-none mb-2'>Referral programme</Link>
                        <Link to="/about" className='d-block text-muted text-decoration-none mb-2'>Careers</Link>
                        <Link to="/product" className='d-block text-muted text-decoration-none mb-2'>DemoTrade.tech</Link>
                        <Link to="/about" className='d-block text-muted text-decoration-none'>Press &amp; media</Link>
                        <Link to="/about" className='d-block text-muted text-decoration-none'>Community impact</Link>
                    </div>

                    <div className='col-12 col-sm-6 col-lg-3 mb-4'>
                        <p className='text-muted' style={{ fontSize: "20px" }}>Support</p>
                        <Link to="/support" className='d-block text-muted text-decoration-none mb-3'>Contact</Link>
                        <Link to="/support" className='d-block text-muted text-decoration-none mb-3'>Support portal</Link>
                        <Link to="/support" className='d-block text-muted text-decoration-none mb-3'>Market Blog</Link>
                        <Link to="/pricing" className='d-block text-muted text-decoration-none mb-3'>List of Charges</Link>
                        <Link to="/support" className='d-block text-muted text-decoration-none mb-3'>Downloads &amp; resources</Link>
                    </div>

                    <div className='col-12 col-sm-6 col-lg-3 mb-4'>
                        <p className='text-muted' style={{ fontSize: "20px" }}>Account</p>
                        <Link to="/signup" className='d-block text-muted text-decoration-none mb-2'>Open An Account</Link>
                        <Link to="/login" className='d-block text-muted text-decoration-none mb-2'>Fund Transfer</Link>
                        <Link to="/signup" className='d-block text-muted text-decoration-none mb-2'>Trading Challenge</Link>
                    </div>
                </div>

                <div className='mt-5 text-muted' style={{ fontSize: "14px" }}>
                    <p>
                        <strong>Educational Demo Disclaimer:</strong> DemoTrade is a full-stack MERN
                        portfolio simulation built for learning and demonstration purposes only.
                        It is not a registered stock broker, depository participant, or financial
                        adviser, and no real-money transactions or live exchange orders are executed.
                    </p>

                    <p>
                        Market charts displayed on this site use delayed or public market data feeds
                        solely for demonstration. Simulated holdings, positions, margins, and order
                        records do not represent actual securities ownership.
                    </p>

                    <p>
                        For project support or feedback inside this demo application, visit the
                        Support Portal or reach out to support@demotrade.example.
                    </p>

                    <div className='mt-4 d-flex justify-content-center flex-wrap gap-4'>
                        <Link to="/product" className='text-muted text-decoration-none'>Equities</Link>
                        <Link to="/product" className='text-muted text-decoration-none'>Derivatives</Link>
                        <Link to="/product" className='text-muted text-decoration-none'>Mutual Funds</Link>
                        <Link to="/pricing" className='text-muted text-decoration-none'>Terms &amp; Conditions</Link>
                        <Link to="/pricing" className='text-muted text-decoration-none'>Policies &amp; Procedures</Link>
                        <Link to="/about" className='text-muted text-decoration-none'>Privacy Policy</Link>
                        <Link to="/support" className='text-muted text-decoration-none'>Disclosure</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
