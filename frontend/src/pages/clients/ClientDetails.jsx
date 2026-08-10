import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../../api/axiosInstance';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/common/Loader';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import './ClientDetails.css';

const statusBadgeClass = (status) => {
    if (status === 'EXPEDIEE') return 'badge badge-shipped';
    if (status === 'LIVREE') return 'badge badge-delivered';
    return 'badge badge-pending';
};

const ClientDetails = () => {
    const { id } = useParams();
    const { role } = useAuth();
    const navigate = useNavigate();
    const canManage = role === 'ADMIN' || role === 'MANAGER';
    const canDelete = role === 'ADMIN';

    const [client, setClient] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [confirmOpen, setConfirmOpen] = useState(false);

    useEffect(() => {
        Promise.all([
            API.get(`/clients/${id}`),
            API.get('/orders', { params: { clientId: id, size: 5, sortBy: 'dateCommande', direction: 'desc' } }),
        ])
            .then(([clientRes, ordersRes]) => {
                setClient(clientRes.data);
                setOrders(ordersRes.data.content);
            })
            .catch((err) => alert(err.response?.data || 'Failed to load client'))
            .finally(() => setLoading(false));
    }, [id]);

    const handleDelete = () => {
        API.delete(`/clients/${id}`)
            .then(() => navigate('/clients'))
            .catch((err) => alert(err.response?.data || 'Failed to delete client'));
    };

    if (loading) return <div className="page"><Loader label="Loading client..." /></div>;
    if (!client) return <div className="page">Client not found.</div>;

    return (
        <div className="page">
            <div className="page-header">
                <h1>{client.name}</h1>
                <div className="client-detail-actions">
                    <Link className="btn btn-secondary" to="/clients">Back</Link>
                    {canManage && <Link className="btn" to={`/clients/${id}/edit`}>Edit</Link>}
                    {canDelete && <button className="btn btn-danger" onClick={() => setConfirmOpen(true)}>Delete</button>}
                </div>
            </div>

            <div className="card section">
                <div className="detail-list">
                    <div className="detail-row"><span className="label">ID</span><span className="value">{client.id}</span></div>
                    <div className="detail-row"><span className="label">Email</span><span className="value">{client.email}</span></div>
                    <div className="detail-row"><span className="label">Phone</span><span className="value">{client.phone ?? '-'}</span></div>
                    <div className="detail-row"><span className="label">City</span><span className="value">{client.city ?? '-'}</span></div>
                </div>
            </div>

            <h2>Recent Orders</h2>
            {orders.length === 0 ? (
                <div className="empty-state">No orders for this client.</div>
            ) : (
                <div className="table-wrapper">
                    <table className="table">
                        <thead>
                            <tr><th>ID</th><th>Date</th><th>Status</th><th></th></tr>
                        </thead>
                        <tbody>
                            {orders.map((o) => (
                                <tr key={o.id}>
                                    <td>{o.id}</td>
                                    <td>{o.dateCommande}</td>
                                    <td><span className={statusBadgeClass(o.status)}>{o.status}</span></td>
                                    <td><Link className="btn btn-secondary btn-sm" to={`/orders/${o.id}`}>View</Link></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <ConfirmDialog
                open={confirmOpen}
                title="Delete client"
                message="This client will be permanently removed."
                onConfirm={handleDelete}
                onCancel={() => setConfirmOpen(false)}
            />
        </div>
    );
};

export default ClientDetails;
