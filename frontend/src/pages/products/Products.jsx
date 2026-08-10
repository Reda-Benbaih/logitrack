import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../../api/axiosInstance';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import SearchBar from '../../components/common/SearchBar';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import './Products.css';

const Products = () => {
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
    const [category, setCategory] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [lowStock, setLowStock] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const fetchProducts = () => {
        setLoading(true);
        API.get('/products', {
            params: {
                page, size, sortBy, direction,
                name: search || undefined,
                category: category || undefined,
                maxPrice: maxPrice || undefined,
                lowStock: lowStock || undefined,
            },
        })
            .then((res) => setData(res.data))
            .catch((err) => alert(err.response?.data || 'Failed to fetch products'))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchProducts();
    }, [page, size, sortBy, direction, search, category, maxPrice, lowStock]);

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
        API.delete(`/products/${deleteId}`)
            .then(() => {
                setDeleteId(null);
                fetchProducts();
            })
            .catch((err) => alert(err.response?.data || 'Failed to delete product'));
    };

    return (
        <div className="page">
            <div className="page-header">
                <h1>Products</h1>
                {canManage && (
                    <button className="btn" onClick={() => navigate('/products/new')}>+ Add Product</button>
                )}
            </div>

            <div className="toolbar products-filters">
                <SearchBar value={search} onChange={(v) => { setSearch(v); setPage(0); }} placeholder="Search by name..." />
                <input className="input" placeholder="Category" value={category} onChange={(e) => { setCategory(e.target.value); setPage(0); }} />
                <input className="input" type="number" placeholder="Max price" value={maxPrice} onChange={(e) => { setMaxPrice(e.target.value); setPage(0); }} />
                <label className="low-stock-toggle">
                    <input type="checkbox" checked={lowStock} onChange={(e) => { setLowStock(e.target.checked); setPage(0); }} />
                    Low stock only
                </label>
            </div>

            {loading ? (
                <Loader label="Loading products..." />
            ) : data.content.length === 0 ? (
                <div className="empty-state">No products found.</div>
            ) : (
                <div className="table-wrapper">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th className="sortable" onClick={() => toggleSort('name')}>Name</th>
                                <th>Category</th>
                                <th className="sortable" onClick={() => toggleSort('price')}>Price</th>
                                <th className="sortable" onClick={() => toggleSort('quantityStock')}>Stock</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.content.map((product) => (
                                <tr key={product.id}>
                                    <td>{product.id}</td>
                                    <td>{product.name}</td>
                                    <td>{product.category}</td>
                                    <td>${product.price.toFixed(2)}</td>
                                    <td>
                                        {product.quantityStock}
                                        {product.quantityStock < 10 && <span className="badge badge-low-stock" style={{ marginLeft: 6 }}>Low</span>}
                                    </td>
                                    <td className="products-actions">
                                        <Link className="btn btn-secondary btn-sm" to={`/products/${product.id}`}>View</Link>
                                        {canManage && (
                                            <Link className="btn btn-secondary btn-sm" to={`/products/${product.id}/edit`}>Edit</Link>
                                        )}
                                        {canDelete && (
                                            <button className="btn btn-danger btn-sm" onClick={() => setDeleteId(product.id)}>Delete</button>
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
                title="Delete product"
                message="This product will be permanently removed."
                onConfirm={confirmDelete}
                onCancel={() => setDeleteId(null)}
            />
        </div>
    );
};

export default Products;
