import React from "react";
import {Link} from 'react-router-dom'
import './Status.css';

const AccessDenied = () => {
    return (
        <div className="status-page">
            <h1>403</h1>
            <p>You do not have permission to view this page.</p>
            <Link className="btn" to="/dashboard">Back to Dashboard</Link>
        </div>
    )
}

export default AccessDenied;
