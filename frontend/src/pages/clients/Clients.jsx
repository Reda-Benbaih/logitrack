import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../../api/axiosInstance';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import SearchBar from '../../components/common/SearchBar';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import './Clients.css';

const Clients = () => {
    const { role } = useAuth();
    const navigate = useNavigate();
    const canManage = role === 'ADMIN' || role === 'MANAGER';
    const canDelete = role === 'ADMIN';

    const [data, setData] = useState({ content: [], totalElements: 0, totalPages: 0 });
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(10);
    const [sortBy, setSortBy] = useState('id');
    const [direction, setDirection] = useState('asc');
    const [search, setSearch] = useState('');
    const [deleteId, setDeleteId] = useState(null);

    const fetchClients = () => {
        setLoading(true);
        API.get('/clients', { params: { page, size, sortBy, direction, name: search || undefined } })
            .then((res) => setData(res.data))
            .catch((err) => alert(err.response?.data || 'Failed to fetch clients'))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchClients();
    }, [page, size, sortBy, direction, search]);

    const toggleSort = (field) => {
        if (sortBy === field) {
            setDirection(direction === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(field);
            setDirection('asc');
        }
        setPage(0);
    };

    const confirmDelete = () => {
        API.delete(`/clients/${deleteId}`)
            .then(() => {
                setDeleteId(null);
                fetchClients();
            })
            .catch((err) => alert(err.response?.data || 'Failed to delete client'));
    };

    return (
        <div className="page">
            <div className="page-header">
                <h1>Clients</h1>
                {canManage && (
                    <button className="btn" onClick={() => navigate('/clients/new')}>+ Add Client</button>
                )}
            </div>

            <div className="toolbar">
                <SearchBar value={search} onChange={(v) => { setSearch(v); setPage(0); }} placeholder="Search by name..." />
            </div>

            {loading ? (
                <Loader label="Loading clients..." />
            ) : data.content.length === 0 ? (
                <div className="empty-state">No clients found.</div>
            ) : (
                <div className="table-wrapper">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th className="sortable" onClick={() => toggleSort('name')}>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>City</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.content.map((client) => (
                                <tr key={client.id}>
                                    <td>{client.id}</td>
                                    <td>{client.name}</td>
                                    <td>{client.email}</td>
                                    <td>{client.phone ?? '-'}</td>
                                    <td>{client.city ?? '-'}</td>
                                    <td className="clients-actions">
                                        <Link className="btn btn-secondary btn-sm" to={`/clients/${client.id}`}>View</Link>
                                        {canManage && (
                                            <Link className="btn btn-secondary btn-sm" to={`/clients/${client.id}/edit`}>Edit</Link>
                                        )}
                                        {canDelete && (
                                            <button className="btn btn-danger btn-sm" onClick={() => setDeleteId(client.id)}>Delete</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <Pagination
                page={page}
                totalPages={data.totalPages}
                totalElements={data.totalElements}
                size={size}
                onPageChange={setPage}
                onSizeChange={(s) => { setSize(s); setPage(0); }}
            />

            <ConfirmDialog
                open={deleteId !== null}
                title="Delete client"
                message="This client will be permanently removed."
                onConfirm={confirmDelete}
                onCancel={() => setDeleteId(null)}
            />
        </div>
    );
};

export default Clients;
