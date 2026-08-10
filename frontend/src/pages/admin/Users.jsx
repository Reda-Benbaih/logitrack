import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../../api/axiosInstance';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import './Users.css';

const roleBadgeClass = (role) => {
    if (role === 'ADMIN') return 'badge badge-admin';
    if (role === 'MANAGER') return 'badge badge-manager';
    return 'badge badge-agent';
};

const Users = () => {
    const navigate = useNavigate();
    const [data, setData] = useState({ content: [], totalElements: 0, totalPages: 0 });
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(10);
    const [sortBy, setSortBy] = useState('id');
    const [direction, setDirection] = useState('asc');
    const [deleteId, setDeleteId] = useState(null);

    const fetchUsers = () => {
        setLoading(true);
        API.get('/users', { params: { page, size, sortBy, direction } })
            .then((res) => setData(res.data))
            .catch((err) => alert(err.response?.data || 'Failed to fetch users'))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchUsers();
    }, [page, size, sortBy, direction]);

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
        API.delete(`/users/${deleteId}`)
            .then(() => {
                setDeleteId(null);
                fetchUsers();
            })
            .catch((err) => alert(err.response?.data || 'Failed to delete user'));
    };

    return (
        <div className="page">
            <div className="page-header">
                <h1>Users</h1>
                <button className="btn" onClick={() => navigate('/users/new')}>+ Add User</button>
            </div>

            {loading ? (
                <Loader label="Loading users..." />
            ) : data.content.length === 0 ? (
                <div className="empty-state">No users found.</div>
            ) : (
                <div className="table-wrapper">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th className="sortable" onClick={() => toggleSort('nom')}>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.content.map((u) => (
                                <tr key={u.id}>
                                    <td>{u.id}</td>
                                    <td>{u.prenom} {u.nom}</td>
                                    <td>{u.email}</td>
                                    <td><span className={roleBadgeClass(u.role)}>{u.role}</span></td>
                                    <td className="users-actions">
                                        <Link className="btn btn-secondary btn-sm" to={`/users/${u.id}/edit`}>Edit</Link>
                                        <button className="btn btn-danger btn-sm" onClick={() => setDeleteId(u.id)}>Delete</button>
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
                title="Delete user"
                message="This user account will be permanently removed."
                onConfirm={confirmDelete}
                onCancel={() => setDeleteId(null)}
            />
        </div>
    );
};

export default Users;
