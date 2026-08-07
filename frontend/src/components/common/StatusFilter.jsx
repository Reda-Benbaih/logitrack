import React from 'react';
import { ORDER_STATUSES } from '../../utils/roles';
import './StatusFilter.css';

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
