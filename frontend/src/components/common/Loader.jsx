import React from 'react';
import './Loader.css';

const Loader = ({ label = 'Loading...' }) => {
    return (
        <div className="loader">
            <span className="loader-spinner" />
            <span>{label}</span>
        </div>
    );
};

export default Loader;
