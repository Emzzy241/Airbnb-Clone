import React from "react";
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
let handleClick;


function Footer() {
    return (
        <React.Fragment>
            <div className="footer">
                <p>Inspiration for future getaways</p>
                <div className="my-footer-top">
                    {
                        handleClick = (value) => {
                            // render another stuff instead

                            if (value === "popular") {
                                mainPopularList.map((top, index) =>
                                    <FooterTops title={top.title}
                                        details={top.details} />
                                )
                            }
                            if (value === "arts") {
                                mainArtsList.map((top, index) =>
                                    <FooterTops title={top.title}
                                        details={top.details} />
                                )
                            }
                            if (value === "arts") {
                                mainBeachList.map((top, index) =>
                                    <FooterTops title={top.title}
                                        details={top.details} />
                                )
                            }

                            else {
                                mainPopularList.map((top, index) =>
                                    <FooterTops title={top.title}
                                        details={top.details} />
                                )
                            }
                        }

                        // handleClick("popular");
                    }
                </div>

                <div className="footer-headers">
                    <h5 className="popular" onClick={handleClick("popular")}>Popular</h5>
                    <h5 className="arts" onClick={handleClick("arts")}>Arts & Culture</h5>
                    <h5 className="beach" onClick={handleClick("beach")}>Beach</h5>
                    <h5 className="mountains" onClick={handleClick("mountains")}>Mountains</h5>
                    <h5 className="outdoors" onClick={handleClick("outdoors")}>Outdoors</h5>
                    <h5 className="things" onClick={handleClick("things")}>Things to do</h5>
                    <h5 className="tips" onClick={handleClick("tips")}>Travel tips & inspiration</h5>
                    <h5 className="friendly" onClick={handleClick("friendly")}>Airbnb-friendly apartments</h5>
                </div>
                {
                    handleClick
                }

                {/* <div className="my-footer-top">
                    {
                        mainPopularList.map((top, index) =>
                            <FooterTops title={top.title}
                                details={top.details} />
                        )
                    }

                </div> */}

            </div>
        </React.Fragment>
    )
}

export default Footer;