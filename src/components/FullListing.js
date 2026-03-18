import img from "../img/rccg-logo-1.png"
import React from "react";
import Listings from "./Listings";

const productListings = [
    {
        listingImg: img,
        listingName: "Apartment in Lagos",
        listingPrice: "$49.99"
    },
    {
        listingImg: img,
        listingName: "Apartment in Lagos",
        listingPrice: "$49.99"
    },
    {
        listingImg: img,
        listingName: "House in Lekki",
        listingPrice: "$58.59 for 2 nights"
    },
    {
        listingImg: img,
        listingName: "House in Lekki",
        listingPrice: "$58.59 for 2 nights"
    },
    {
        listingImg: img,
        listingName: "Apartment in Ikoyi",
        listingPrice: "$58.59 for 2 nights"
    },
    {
        listingImg: img,
        listingName: "Apartment in Ikoyi",
        listingPrice: "$58.59 for 2 nights"
    },
    {
        listingImg: img,
        listingName: "Apartment in Ikoyi",
        listingPrice: "$58.59 for 2 nights"
    }
]

function FullListing(props) {
    return (
        <React.Fragment>
            <br></br>
            <div className="full-listing">
                <h3 className="full-listing-header">{props.listingHeader}</h3>
            {
                productListings.map((product, index) =>
                    <Listings listingImg={product.listingImg}
                        listingName={product.listingName}
                        listingPrice={product.listingPrice}
                        key={index}
                    />
                )}
            </div>
        </React.Fragment>
    )
}

export default FullListing;