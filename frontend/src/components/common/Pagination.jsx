import React from 'react';
import './Pagination.css';

const Pagination = ({ page, totalPages, totalElements, size, onPageChange, onSizeChange }) => {
    if (totalElements === 0) return null;

    return (
        <div className="pagination">
            <span className="pagination-total">{totalElements} item{totalElements !== 1 ? 's' : ''} total</span>

            <div className="pagination-controls">
                <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onPageChange(page - 1)}
                    disabled={page <= 0}
                >
                    Prev
                </button>
                <span className="pagination-page">Page {page + 1} / {Math.max(totalPages, 1)}</span>
                <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onPageChange(page + 1)}
                    disabled={page + 1 >= totalPages}
                >
                    Next
                </button>
            </div>

            <select
                className="input pagination-size"
                value={size}
                onChange={(e) => onSizeChange(Number(e.target.value))}
            >
                <option value={5}>5 / page</option>
                <option value={10}>10 / page</option>
                <option value={25}>25 / page</option>
                <option value={50}>50 / page</option>
            </select>
        </div>
    );
};

export default Pagination;
