import React from "react";
import airbnbLogo from "../img/rccg-logo-1.png"

function Navbar() {
    return (
        <React.Fragment>
            <div className="navbar">
                <div className="nav-items-left">
                    <img src={airbnbLogo} alt="airbnb logo" />
                </div>

                <div className="nav-items-center">
                    <div className="nav-item-all">
                        <div className="nav-item">
                            <img src={airbnbLogo} alt="img"/>

                            <p>Homes</p>
                        </div>
                        <div className="nav-item">
                            <img src={airbnbLogo} alt="img"/>

                            <p>Experiences</p>
                        </div>
                        <div className="nav-item">
                            <img src={airbnbLogo} alt="img"/>

                            <p>Services</p>
                        </div>
                    </div>

                    <div className="inputs">
                        <input type="text" placeholder="Search destinations" />
                        <input type="text" placeholder="Add dates" />
                        <input type="text" placeholder="Add guests" />
                        <button type="submit" >Search</button>
                    </div>
                </div>

                <div className="nav-items-right">
                    <p>Become a host</p>
                    {/* icon website */}
                    {/* icon navigation */}
                </div>
            </div>
            
        </React.Fragment>
    )
}

export default Navbar