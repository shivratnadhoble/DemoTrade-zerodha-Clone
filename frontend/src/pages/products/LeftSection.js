import React from "react";

function LeftSection({
    imageURL,
    productName,
    productDescription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore,
}) {
    return (
        <div className="container my-4 my-md-5 py-2 py-md-4">
            <div className="row align-items-center g-4">
                {/* IMAGE on LEFT side */}
                <div className="col-12 col-lg-6 p-3 p-md-4 text-center">
                    <img src={imageURL} alt={productName} className="img-fluid" />
                </div>
                {/* TEXT on RIGHT side */}
                <div className="col-12 col-lg-6 p-3 p-md-4">
                    <h1>{productName}</h1>
                    <p className="mt-3">{productDescription}</p>
                    <div className="mt-3 d-flex flex-wrap gap-4">
                        <a href={tryDemo || "/login"}>Try Demo</a>
                        <a href={learnMore || "/pricing"}>Learn More</a>
                    </div>
                    <div className="mt-3 d-flex flex-wrap gap-3">
                        <a href={googlePlay || "/signup"}>
                            <img src="/media/images/googlePlayBadge.svg" alt="Google Play Badge" />
                        </a>
                        <a href={appStore || "/signup"}>
                            <img src="/media/images/appstoreBadge.svg" alt="App Store Badge" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;