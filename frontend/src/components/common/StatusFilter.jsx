import React from 'react';
import './StatusFilter.css';

const ORDER_STATUSES = ['EN_ATTENTE', 'EXPEDIEE', 'LIVREE'];

const StatusFilter = ({ value, onChange }) => {
    return (
        <select className="input status-filter" value={value} onChange={(e) => onChange(e.target.value)}>
            <option value="">All statuses</option>
            {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>{status}</option>
            ))}
        </select>
    );
};

export default StatusFilter;
