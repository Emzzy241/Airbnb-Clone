import React, { useState } from "react";
import { v4 } from "uuid";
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

const mainMountainsList = [
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    },
    {
        title: "Mountains",
        details: "Apartment Rentals"
    }
]

const categoryDataMap = {
    popular: mainPopularList,
    arts: mainArtsList,
    beach: mainBeachList,
    mountains: mainMountainsList
};

// The benefits of the Dictionary:
// 1. way is much easier to read (it completely removes the clutter of if statements inside the component logic)
// 2. Scalability: If prompted to add 10 more categories tomorrow, there is no need to touch the component logic at all. One should just add a new array, drop it into categoryDataMap, and add the onClick button.
// 3. Performance: Looking up a value in a JavaScript object using a key (categoryDataMap["arts"]) is instantly fast, whereas an if/else chain has to be evaluated line by line.
// 4. Another key benefit I found is this:     let currentListToRender = categoryDataMap[activeCategory] || mainPopularList; // It defaults to mainPopularList if a category exists not instead of crashing my app
function Footer() {
    // A State variable to track the active category. --> Setting popular as the default
    const [activeCategory, setActiveCategory] = useState("popular")
    // Another State variable to determine which list to render based on the current state. We equate it to mainPopularList as the default fallback
    let currentListToRender = categoryDataMap[activeCategory] || mainPopularList;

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
                        currentListToRender.map((top) =>
                            <FooterTops
                                key={v4()}
                                title={top.title}
                                details={top.details}
                            />

                        )
                    }
                    {/* {
                        currentListToRender.map((top, index) =>
                            <FooterTops
                                key={index}
                                title={top.title}
                                details={top.details}
                            />

                        )
                    } */}

                </div>

            </div>
        </React.Fragment>
    )
}

// Using a Bunch of if statements to do this: The conditional rendering method.
// This is slow and let's say one needs to add 10 lists tomorrow, this leads to if statements cluttering
// function Footer() {
//     // A State variable to track the active category. --> Setting popular as the default
//     const [activeCategory, setActiveCategory] = useState("popular")
//     // Another State variable to determine which list to render based on the current state. We equate it to mainPopularList as the default fallback
//     let currentListToRender = mainPopularList;

//     if (activeCategory === "arts") {
//         currentListToRender = mainArtsList;
//     }
//     else if (activeCategory === "beach") {
//         currentListToRender = mainBeachList;
//     }
//     else if (activeCategory === "mountains") {
//         currentListToRender = mainMountainsList;
//     }


//     return (
//         <React.Fragment>
//             <div className="footer">
//                 <p>Inspiration for future getaways</p>

//                 <div className="footer-headers">
//                     <h5 className="popular" onClick={() => setActiveCategory("popular")}>Popular</h5>
//                     <h5 className="arts" onClick={() => setActiveCategory("arts")}>Arts & Culture</h5>
//                     <h5 className="beach" onClick={() => setActiveCategory("beach")}>Beach</h5>
//                     <h5 className="mountains" onClick={() => setActiveCategory("mountains")}>Mountains</h5>
//                     <h5 className="outdoors" onClick={() => setActiveCategory("outdoors")}>Outdoors</h5>
//                     <h5 className="things" onClick={() => setActiveCategory("things")}>Things to do</h5>
//                     <h5 className="tips" onClick={() => setActiveCategory("tips")}>Travel tips & inspiration</h5>
//                     <h5 className="friendly" onClick={() => setActiveCategory("friendly")}>Airbnb-friendly apartments</h5>
//                 </div>

//                 <div className="my-footer-top">
//                     {
//                         currentListToRender.map((top, index) =>
//                             <FooterTops
//                                 key={index}
//                                 title={top.title}
//                                 details={top.details}
//                             />

//                         )
//                     }

//                 </div>

//             </div>
//         </React.Fragment>
//     )
// }

export default Footer;