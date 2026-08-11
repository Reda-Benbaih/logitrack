import React from "react";
import { Link } from "react-router-dom";
import './Status.css';

const NotFound = () => {
    return (
        <div className="status-page">
            <h1>404</h1>
            <p>the page you are looking for does not exist.</p>
            <Link className="btn" to="/dashboard">Back to Dashboard</Link>
        </div>
    )
}

export default NotFound;
