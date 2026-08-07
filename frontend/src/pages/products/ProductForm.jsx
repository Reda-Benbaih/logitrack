import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useParams, Link } from 'react-router-dom';
import API from '../../api/axiosInstance';
import Loader from '../../components/common/Loader';
import './ProductForm.css';

const schema = yup.object().shape({
    name: yup.string().required('Name is required'),
    category: yup.string().required('Category is required'),
    price: yup.number().typeError('Price must be a number').min(0, 'Price must be positive').required('Price is required'),
    quantityStock: yup.number().typeError('Stock must be a number').min(0, 'Stock must be positive').required('Stock quantity is required'),
});

const ProductForm = () => {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(isEdit);

    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(schema) });

    useEffect(() => {
        if (isEdit) {
            API.get(`/products/${id}`)
                .then((res) => reset(res.data))
                .catch((err) => alert(err.response?.data || 'Failed to load product'))
                .finally(() => setLoading(false));
        }
    }, [id]);

    const onSubmit = (data) => {
        const request = isEdit ? API.put(`/products/${id}`, data) : API.post('/products', data);
        request
            .then(() => navigate('/products'))
            .catch((err) => alert(err.response?.data || 'Failed to save product'));
    };

    if (loading) return <div className="page"><Loader label="Loading product..." /></div>;

    return (
        <div className="page">
            <div className="page-header">
                <h1>{isEdit ? 'Edit Product' : 'Add Product'}</h1>
                <Link className="btn btn-secondary" to="/products">Back to list</Link>
            </div>

            <div className="card product-form-card">
                <form className="form" onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" className={`input${errors.name ? ' has-error' : ''}`} {...register('name')} />
                        {errors.name && <p className="form-error">{errors.name.message}</p>}
                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <input type="text" className={`input${errors.category ? ' has-error' : ''}`} {...register('category')} />
                        {errors.category && <p className="form-error">{errors.category.message}</p>}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Price</label>
                            <input type="number" step="0.01" className={`input${errors.price ? ' has-error' : ''}`} {...register('price')} />
                            {errors.price && <p className="form-error">{errors.price.message}</p>}
                        </div>
                        <div className="form-group">
                            <label>Stock Quantity</label>
                            <input type="number" className={`input${errors.quantityStock ? ' has-error' : ''}`} {...register('quantityStock')} />
                            {errors.quantityStock && <p className="form-error">{errors.quantityStock.message}</p>}
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn" disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Product'}
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={() => navigate('/products')}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductForm;
