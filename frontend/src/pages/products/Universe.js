import React from "react";
import { Link } from "react-router-dom";

function Universe() {
    return (
        <div className="container mt-5 mb-5">
            <div className="row text-center">
                <h1>The DemoTrade Universe</h1>
                <p>
                    Extend your trading and investment simulation with our modular ecosystem tools
                </p>

                <div className="col-4 p-3 mt-5">
                    <img src="/media/images/demoThematic.svg" style={{ width: "65%" }} alt="ThemeBasket Logo" />
                    <p className="text-small text-muted">Thematic investment platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="/media/images/demoAlgo.svg" style={{ width: "65%" }} alt="AlgoFlow Logo" />
                    <p className="text-small text-muted">Algo &amp; strategy platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="/media/images/demoOptions.svg" style={{ width: "65%" }} alt="OptiLab Logo" />
                    <p className="text-small text-muted">Options analysis platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="/media/images/demoFunds.svg" style={{ width: "65%" }} alt="DemoAsset Logo" />
                    <p className="text-small text-muted">Asset management</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="/media/images/demoBonds.svg" style={{ width: "65%" }} alt="YieldVault Logo" />
                    <p className="text-small text-muted">Bonds &amp; fixed income</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="/media/images/demoProtect.svg" style={{ width: "65%" }} alt="ShieldCover Logo" />
                    <p className="text-small text-muted">Protection &amp; insurance</p>
                </div>
                <Link
                  to="/signup"
                  className='p-2 btn btn-primary fs-5 mb-3 mt-5'
                  style={{ width: "20%", margin: "0 auto" }}
                >
                  Signup Now
                </Link>
            </div>
        </div>
    );
}

export default Universe;
