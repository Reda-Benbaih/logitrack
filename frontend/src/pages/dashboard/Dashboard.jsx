import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axiosInstance';
import { useAuth } from '../../context/AuthContext';
import DashboardCard from '../../components/common/DashboardCard';
import Loader from '../../components/common/Loader';
import './Dashboard.css';

const statusBadgeClass = (status) => {
    if (status === 'EXPEDIEE') return 'badge badge-shipped';
    if (status === 'LIVREE') return 'badge badge-delivered';
    return 'badge badge-pending';
};

const Dashboard = () => {
    const { user, role } = useAuth();
    const canViewStats = role === 'ADMIN' || role === 'MANAGER';
    const isAdmin = role === 'ADMIN';
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(canViewStats);

    useEffect(() => {
        if (canViewStats) {
            API.get('/statistics')
                .then((res) => setStats(res.data))
                .catch((err) => alert(err.response?.data || 'Failed to load statistics'))
                .finally(() => setLoading(false));
        }
    }, [role, canViewStats]);

    return (
        <div className="page">
            <div className="page-header">
                <h1>Welcome back, {user?.prenom || 'User'}</h1>
            </div>
            <p className="text-muted section">Logged in as <strong>{user?.email}</strong> — role: {role}</p>

            {canViewStats && (
                loading ? (
                    <Loader label="Loading statistics..." />
                ) : stats && (
                    <>
                        <div className="grid grid-cols-3 section">
                            <DashboardCard label="Clients" value={stats.totalClients} />
                            <DashboardCard label="Products" value={stats.totalProducts} />
                            <DashboardCard label="Orders" value={stats.totalOrders} />
                            <DashboardCard label="Pending orders" value={stats.pendingOrdersCount} variant="warning" />
                            <DashboardCard label="Shipped orders" value={stats.shippedOrdersCount} variant="info" />
                            <DashboardCard label="Delivered orders" value={stats.deliveredOrdersCount} variant="success" />
                        </div>

                        <div className="grid grid-cols-2 section">
                            <div className="card">
                                <h3>Low Stock Products</h3>
                                {stats.lowStockProducts?.length ? (
                                    <ul className="dashboard-low-stock">
                                        {stats.lowStockProducts.map((p) => (
                                            <li key={p.id}>
                                                <span>{p.name}</span>
                                                <span className="badge badge-low-stock">{p.quantityStock} left</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : <p className="text-muted">No low stock products.</p>}
                            </div>

                            <div className="card">
                                <h3>Best Selling Product</h3>
                                {stats.topProduct ? (
                                    <div className="detail-list">
                                        <div className="detail-row"><span className="label">Name</span><span className="value">{stats.topProduct.name}</span></div>
                                        <div className="detail-row"><span className="label">Category</span><span className="value">{stats.topProduct.category}</span></div>
                                        <div className="detail-row"><span className="label">Price</span><span className="value">${stats.topProduct.price.toFixed(2)}</span></div>
                                    </div>
                                ) : <p className="text-muted">No orders yet.</p>}
                            </div>
                        </div>

                        <div className="section">
                            <h3>Recent Orders</h3>
                            {stats.recentOrders?.length ? (
                                <div className="table-wrapper">
                                    <table className="table">
                                        <thead><tr><th>ID</th><th>Client</th><th>Date</th><th>Status</th></tr></thead>
                                        <tbody>
                                            {stats.recentOrders.map((o) => (
                                                <tr key={o.id}>
                                                    <td>{o.id}</td>
                                                    <td>{o.client?.name}</td>
                                                    <td>{o.dateCommande}</td>
                                                    <td><span className={statusBadgeClass(o.status)}>{o.status}</span></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : <p className="text-muted">No recent orders.</p>}
                        </div>
                    </>
                )
            )}

            <div className="dashboard-nav-cards">
                <div className="dashboard-nav-card">
                    <h3>Clients</h3>
                    <p>Manage customer profiles and contacts.</p>
                    <Link className="btn btn-secondary btn-sm" to="/clients">View Clients</Link>
                </div>
                <div className="dashboard-nav-card">
                    <h3>Products</h3>
                    <p>Browse stock inventory and pricing.</p>
                    <Link className="btn btn-secondary btn-sm" to="/products">View Products</Link>
                </div>
                <div className="dashboard-nav-card">
                    <h3>Orders</h3>
                    <p>Track purchase orders and delivery status.</p>
                    <Link className="btn btn-secondary btn-sm" to="/orders">View Orders</Link>
                </div>
                {isAdmin && (
                    <div className="dashboard-nav-card">
                        <h3>Users</h3>
                        <p>Manage application users and roles.</p>
                        <Link className="btn btn-secondary btn-sm" to="/users">Manage Users</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
