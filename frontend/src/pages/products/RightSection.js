import React from "react";

function RightSection({ imageURL, productName, productDescription, learnMore }) {
    return (
        <div className="container my-5">
            <div className="row align-items-center g-4">

                {/* Left Side - Text */}
                <div className="col-12 col-lg-6 p-3 p-md-4 order-2 order-lg-1">
                    <h1>{productName}</h1>
                    <p className="mt-3">{productDescription}</p>
                    <a href={learnMore || "/pricing"} className="mt-2 d-inline-block">
                        Learn More
                    </a>
                </div>

                {/* Right Side - Image */}
                <div className="col-12 col-lg-6 p-3 text-center order-1 order-lg-2">
                    <img
                        src={imageURL}
                        alt={productName}
                        className="img-fluid"
                    />
                </div>

            </div>
        </div>
    );
}

export default RightSection;
