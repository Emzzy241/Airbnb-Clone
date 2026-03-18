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
    return (
        <React.Fragment>
            <div className="footer">
                <p>Inspiration for future getaways</p>

                <div className="footer-headers">
                    <h5 className="popular">Popular</h5>
                    <h5 className="arts">Arts & Culture</h5>
                    <h5 className="beach">Beach</h5>
                    <h5 className="mountains">Mountains</h5>
                    <h5 className="outdoors">Outdoors</h5>
                    <h5 className="things">Things to do</h5>
                    <h5 className="tips">Travel tips & inspiration</h5>
                    <h5 className="friendly">Airbnb-friendly apartments</h5>
                </div>

                <div className="my-footer-top">
                    {
                        mainPopularList.map((top, index) =>
                            <FooterTops title={top.title}
                                details={top.details} />
                        )
                    }

                </div>







                <div className="popular">

                </div>
            </div>
        </React.Fragment>
    )
}

export default Footer;