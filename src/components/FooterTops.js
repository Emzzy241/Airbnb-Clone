import React from "react";

function FooterTops(props) {
    return (
        <React.Fragment>
            <div className="footer-top">
                <br />
                <br />
                <h5>{props.title}</h5>
                <p>{props.details}</p>
            </div>
        </React.Fragment>
    )
}

export default FooterTops;