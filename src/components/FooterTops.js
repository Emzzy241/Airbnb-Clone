import React from "react";
import PropTypes from "prop-types"
import propTypes from "prop-types";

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

FooterTops.propTypes = {
    title: PropTypes.string.isRequired,
    details: propTypes.string.isRequired
}

export default FooterTops;