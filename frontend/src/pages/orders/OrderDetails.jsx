import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../../api/axiosInstance';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/common/Loader';
import './OrderDetails.css';

const ORDER_STATUSES = ['EN_ATTENTE', 'EXPEDIEE', 'LIVREE'];

const statusBadgeClass = (status) => {
    if (status === 'EXPEDIEE') return 'badge badge-shipped';
    if (status === 'LIVREE') return 'badge badge-delivered';
    return 'badge badge-pending';
};

const OrderDetails = () => {
    const { id } = useParams();
    const { role } = useAuth();
    const canManage = role === 'ADMIN' || role === 'MANAGER';

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const [newProductId, setNewProductId] = useState('');
    const [newQuantity, setNewQuantity] = useState(1);

    const fetchOrder = () => {
        API.get(`/orders/${id}`)
            .then((res) => setOrder(res.data))
            .catch((err) => alert(err.response?.data || 'Failed to load order'))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchOrder();
        if (canManage) {
            API.get('/products', { params: { size: 200, sortBy: 'name' } }).then((res) => setProducts(res.data.content));
        }
    }, [id]);

    const handleStatusChange = (newStatus) => {
        API.put(`/orders/${id}/status`, { status: newStatus })
            .then(() => fetchOrder())
            .catch((err) => alert(err.response?.data || 'Failed to update order status'));
    };

    const handleAddLine = (e) => {
        e.preventDefault();
        if (!newProductId || !newQuantity) return;
        API.post(`/orders/${id}/products`, { productId: Number(newProductId), quantity: Number(newQuantity) })
            .then(() => {
                setNewProductId('');
                setNewQuantity(1);
                fetchOrder();
            })
            .catch((err) => alert(err.response?.data || 'Failed to add product'));
    };

    if (loading) return <div className="page"><Loader label="Loading order..." /></div>;
    if (!order) return <div className="page">Order not found.</div>;

    return (
        <div className="page">
            <div className="page-header">
                <h1>Order #{order.id}</h1>
                <Link className="btn btn-secondary" to="/orders">Back to list</Link>
            </div>

            <div className="card section">
                <div className="detail-list">
                    <div className="detail-row"><span className="label">Client</span><span className="value">{order.client?.name}</span></div>
                    <div className="detail-row"><span className="label">Date</span><span className="value">{order.dateCommande}</span></div>
                    <div className="detail-row">
                        <span className="label">Status</span>
                        <span className="value">
                            <span className={statusBadgeClass(order.status)}>{order.status}</span>
                        </span>
                    </div>
                    <div className="detail-row">
                        <span className="label">Change status</span>
                        <select className="input order-status-select" value={order.status} onChange={(e) => handleStatusChange(e.target.value)}>
                            {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            <h2>Order Items</h2>
            <div className="table-wrapper">
                <table className="table">
                    <thead>
                        <tr><th>Product</th><th>Category</th><th>Unit Price</th><th>Quantity</th><th>Line Total</th></tr>
                    </thead>
                    <tbody>
                        {order.orderLines?.map((line) => (
                            <tr key={line.id}>
                                <td>{line.product?.name}</td>
                                <td>{line.product?.category}</td>
                                <td>${line.product?.price.toFixed(2)}</td>
                                <td>{line.quantity}</td>
                                <td>${(line.product?.price * line.quantity).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {canManage && (
                <div className="section">
                    <h3>Add a product to this order</h3>
                    <form className="add-line-form" onSubmit={handleAddLine}>
                        <select className="input" value={newProductId} onChange={(e) => setNewProductId(e.target.value)}>
                            <option value="">-- Select product --</option>
                            {products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.quantityStock} in stock)</option>)}
                        </select>
                        <input type="number" min="1" className="input" value={newQuantity} onChange={(e) => setNewQuantity(e.target.value)} />
                        <button type="submit" className="btn btn-sm">Add</button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default OrderDetails;
