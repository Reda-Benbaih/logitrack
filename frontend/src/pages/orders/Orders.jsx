import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../../api/axiosInstance';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import StatusFilter from '../../components/common/StatusFilter';
import './Orders.css';

const statusBadgeClass = (status) => {
    if (status === 'EXPEDIEE') return 'badge badge-shipped';
    if (status === 'LIVREE') return 'badge badge-delivered';
    return 'badge badge-pending';
};

const Orders = () => {
    const { role } = useAuth();
    const navigate = useNavigate();
    const canManage = role === 'ADMIN' || role === 'MANAGER';

    const [data, setData] = useState({ content: [], totalElements: 0, totalPages: 0 });
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(10);
    const [sortBy, setSortBy] = useState('id');
    const [direction, setDirection] = useState('desc');
    const [status, setStatus] = useState('');
    const [clientId, setClientId] = useState('');

    useEffect(() => {
        API.get('/clients', { params: { size: 200, sortBy: 'name' } }).then((res) => setClients(res.data.content));
    }, []);

    const fetchOrders = () => {
        setLoading(true);
        API.get('/orders', { params: { page, size, sortBy, direction, status: status || undefined, clientId: clientId || undefined } })
            .then((res) => setData(res.data))
            .catch((err) => alert(err.response?.data || 'Failed to fetch orders'))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchOrders();
    }, [page, size, sortBy, direction, status, clientId]);

    const toggleSort = (field) => {
        if (sortBy === field) {
            setDirection(direction === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(field);
            setDirection('asc');
        }
        setPage(0);
    };

    return (
        <div className="page">
            <div className="page-header">
                <h1>Orders</h1>
                {canManage && (
                    <button className="btn" onClick={() => navigate('/orders/new')}>+ New Order</button>
                )}
            </div>

            <div className="toolbar orders-filters">
                <StatusFilter value={status} onChange={(v) => { setStatus(v); setPage(0); }} />
                <select className="input" value={clientId} onChange={(e) => { setClientId(e.target.value); setPage(0); }}>
                    <option value="">All clients</option>
                    {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
            </div>

            {loading ? (
                <Loader label="Loading orders..." />
            ) : data.content.length === 0 ? (
                <div className="empty-state">No orders found.</div>
            ) : (
                <div className="table-wrapper">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Client</th>
                                <th className="sortable" onClick={() => toggleSort('dateCommande')}>Date</th>
                                <th className="sortable" onClick={() => toggleSort('status')}>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.content.map((order) => (
                                <tr key={order.id}>
                                    <td>{order.id}</td>
                                    <td>{order.client?.name ?? '-'}</td>
                                    <td>{order.dateCommande}</td>
                                    <td><span className={statusBadgeClass(order.status)}>{order.status}</span></td>
                                    <td className="orders-actions">
                                        <Link className="btn btn-secondary btn-sm" to={`/orders/${order.id}`}>View</Link>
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
        </div>
    );
};

export default Orders;
