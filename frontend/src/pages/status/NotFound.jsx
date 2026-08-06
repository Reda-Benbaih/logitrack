import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div>
            <h1> 404 - Page Not found</h1>
            <p> the page you are looking for does not exist</p>
            <Link to = "/dashboard">back to dashboard</Link>
        </div>
    )
}

export default NotFound;