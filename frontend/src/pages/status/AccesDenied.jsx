import React from "react";
import {Link} from 'react-router-dom'

const AccessDenied = () => {
    return (
        <div>
            <h1>403 - Access Denied </h1>
            <p>you do not have permission to view this page</p>
            <Link to = "/dashboard"> Back to Dashboard</Link>
        </div>
    )
}

export default AccessDenied;