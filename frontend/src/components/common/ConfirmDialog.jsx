import React from 'react';
import './ConfirmDialog.css';

const ConfirmDialog = ({ open, title = 'Are you sure?', message, onConfirm, onCancel }) => {
    if (!open) return null;

    return (
        <div className="confirm-overlay" onClick={onCancel}>
            <div className="confirm-dialog" onClick={(e) => e.stopPropagation()}>
                <h3>{title}</h3>
                {message && <p className="text-muted">{message}</p>}
                <div className="form-actions">
                    <button className="btn btn-danger" onClick={onConfirm}>Confirm</button>
                    <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDialog;
