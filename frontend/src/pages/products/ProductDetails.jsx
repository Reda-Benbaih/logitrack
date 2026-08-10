import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../../api/axiosInstance';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/common/Loader';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const { role } = useAuth();
    const navigate = useNavigate();
    const canManage = role === 'ADMIN' || role === 'MANAGER';
    const canDelete = role === 'ADMIN';

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [confirmOpen, setConfirmOpen] = useState(false);

    useEffect(() => {
        API.get(`/products/${id}`)
            .then((res) => setProduct(res.data))
            .catch((err) => alert(err.response?.data || 'Failed to load product'))
            .finally(() => setLoading(false));
    }, [id]);

    const handleDelete = () => {
        API.delete(`/products/${id}`)
            .then(() => navigate('/products'))
            .catch((err) => alert(err.response?.data || 'Failed to delete product'));
    };

    if (loading) return <div className="page"><Loader label="Loading product..." /></div>;
    if (!product) return <div className="page">Product not found.</div>;

    return (
        <div className="page">
            <div className="page-header">
                <h1>{product.name}</h1>
                <div className="product-detail-actions">
                    <Link className="btn btn-secondary" to="/products">Back</Link>
                    {canManage && <Link className="btn" to={`/products/${id}/edit`}>Edit</Link>}
                    {canDelete && <button className="btn btn-danger" onClick={() => setConfirmOpen(true)}>Delete</button>}
                </div>
            </div>

            <div className="card">
                <div className="detail-list">
                    <div className="detail-row"><span className="label">ID</span><span className="value">{product.id}</span></div>
                    <div className="detail-row"><span className="label">Category</span><span className="value">{product.category}</span></div>
                    <div className="detail-row"><span className="label">Price</span><span className="value">${product.price.toFixed(2)}</span></div>
                    <div className="detail-row">
                        <span className="label">Stock</span>
                        <span className="value">
                            {product.quantityStock}
                            {product.quantityStock < 10 && <span className="badge badge-low-stock" style={{ marginLeft: 8 }}>Low stock</span>}
                        </span>
                    </div>
                </div>
            </div>

            <ConfirmDialog
                open={confirmOpen}
                title="Delete product"
                message="This product will be permanently removed."
                onConfirm={handleDelete}
                onCancel={() => setConfirmOpen(false)}
            />
        </div>
    );
};

export default ProductDetails;
