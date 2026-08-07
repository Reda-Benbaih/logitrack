import React from 'react';
import './DashboardCard.css';

const DashboardCard = ({ label, value, variant = 'default' }) => {
    return (
        <div className={`dashboard-card dashboard-card-${variant}`}>
            <div className="dashboard-card-value">{value}</div>
            <div className="dashboard-card-label">{label}</div>
        </div>
    );
};

export default DashboardCard;
