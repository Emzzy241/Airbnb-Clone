import React from "react";

function Listings(props) {

    return (
        <React.Fragment>
            <div className="listings">
                <div className="listing">
                    <img src={props.listingImg} alt="img"/>
                    <h4 className="listing-name">{props.listingName}</h4>
                    <p className="listing-price">{props.listingPrice}</p>
                </div>
            </div>
        </React.Fragment>
    )
}

export default Listings;    