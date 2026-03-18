import React, { useState } from "react";
import FooterTops from "./FooterTops";

const mainPopularList = [
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    },
    {
        title: "Dallas",
        details: "Apartment Rentals"
    }
]

const mainArtsList = [
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    },
    {
        title: "Arts",
        details: "Apartment Rentals"
    }
]

const mainBeachList = [
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    },
    {
        title: "Beach",
        details: "Apartment Rentals"
    }
]

// Come back by midnight to try to get it.
// class Footer extends React.Component {
//     constructor(props) {
//         super(props);
//         this.state = {
//             listVisibleOnPage: false
//         };
//     }

//     handleClick = () => {
//         this.setState(prevState => ({
//             listVisibleOnPage: !prevState.listVisibleOnPage
//         }));
//     }

//     render () {
//         let currentlyVisibleState = null;
//         if (this.state.listVisibleOnPage) {
//             currentlyVisibleState = <FooterTops />;
//         } else {
//             currentlyVisibleState = <FooterTops />;
//         }

//         return (
//             <React.Fragment>
//                  <p>Inspiration for future getaways</p>

//                 <div className="footer-headers">
//                     <h5 className="popular">Popular</h5>
//                     <h5 className="arts">Arts & Culture</h5>
//                     <h5 className="beach">Beach</h5>
//                     <h5 className="mountains">Mountains</h5>
//                     <h5 className="outdoors">Outdoors</h5>
//                     <h5 className="things">Things to do</h5>
//                     <h5 className="tips">Travel tips & inspiration</h5>
//                     <h5 className="friendly">Airbnb-friendly apartments</h5>
//                 </div>

//                 {currentlyVisibleState}
//                 <button onClick={this.handleClick}>Click to show next</button>
//             </React.Fragment>
//         )

//     }
// }


function Footer() {
    // A State variable to track the active category. --> Setting popular as the default
    const [activeCategory, setActiveCategory] = useState("popular")
    // Another State variable to determine which list to render based on the current state. We equate it to mainPopularList as the default fallback
    let currentListToRender = mainPopularList;

    if (activeCategory === "arts") {
        currentListToRender = mainArtsList;
    }
    else if (activeCategory === "beach") {
        currentListToRender = mainBeachList;
    }


    return (
        <React.Fragment>
            <div className="footer">
                <p>Inspiration for future getaways</p>

                <div className="footer-headers">
                    <h5 className="popular" onClick={() => setActiveCategory("popular")}>Popular</h5>
                    <h5 className="arts" onClick={() => setActiveCategory("arts")}>Arts & Culture</h5>
                    <h5 className="beach" onClick={() => setActiveCategory("beach")}>Beach</h5>
                    <h5 className="mountains" onClick={() => setActiveCategory("mountains")}>Mountains</h5>
                    <h5 className="outdoors" onClick={() => setActiveCategory("outdoors")}>Outdoors</h5>
                    <h5 className="things" onClick={() => setActiveCategory("things")}>Things to do</h5>
                    <h5 className="tips" onClick={() => setActiveCategory("tips")}>Travel tips & inspiration</h5>
                    <h5 className="friendly" onClick={() => setActiveCategory("friendly")}>Airbnb-friendly apartments</h5>
                </div>

                <div className="my-footer-top">
                    {
                        currentListToRender.map((top, index) =>
                            <FooterTops
                                key={index}
                                title={top.title}
                                details={top.details}
                            />

                        )
                    }

                </div>

            </div>
        </React.Fragment>
    )
}

export default Footer;