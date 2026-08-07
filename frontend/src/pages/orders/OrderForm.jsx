import React, { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import API from '../../api/axiosInstance';
import Loader from '../../components/common/Loader';
import './OrderForm.css';

const schema = yup.object().shape({
    clientId: yup.string().required('Client is required'),
    orderLines: yup.array().of(
        yup.object().shape({
            productId: yup.string().required('Product is required'),
            quantity: yup.number().typeError('Quantity must be a number').min(1, 'Minimum quantity is 1').required('Quantity is required'),
        })
    ).min(1, 'Add at least one product'),
});

const OrderForm = () => {
    const navigate = useNavigate();
    const [clients, setClients] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: { clientId: '', orderLines: [{ productId: '', quantity: 1 }] },
    });

    const { fields, append, remove } = useFieldArray({ control, name: 'orderLines' });

    useEffect(() => {
        Promise.all([
            API.get('/clients', { params: { size: 200, sortBy: 'name' } }),
            API.get('/products', { params: { size: 200, sortBy: 'name' } }),
        ])
            .then(([clientsRes, productsRes]) => {
                setClients(clientsRes.data.content);
                setProducts(productsRes.data.content);
            })
            .catch((err) => alert(err.response?.data || 'Failed to load data'))
            .finally(() => setLoading(false));
    }, []);

    const onSubmit = (data) => {
        const payload = {
            clientId: Number(data.clientId),
            orderLines: data.orderLines.map((line) => ({
                productId: Number(line.productId),
                quantity: Number(line.quantity),
            })),
        };
        API.post('/orders', payload)
            .then((res) => navigate(`/orders/${res.data.id}`))
            .catch((err) => alert(err.response?.data || 'Failed to create order'));
    };

    if (loading) return <div className="page"><Loader label="Loading..." /></div>;

    return (
        <div className="page">
            <div className="page-header">
                <h1>New Order</h1>
                <Link className="btn btn-secondary" to="/orders">Back to list</Link>
            </div>

            <div className="card">
                <form className="form" style={{ maxWidth: 560 }} onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-group">
                        <label>Client</label>
                        <select className={`input${errors.clientId ? ' has-error' : ''}`} {...register('clientId')}>
                            <option value="">-- Choose client --</option>
                            {clients.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.email})</option>)}
                        </select>
                        {errors.clientId && <p className="form-error">{errors.clientId.message}</p>}
                    </div>

                    <h3>Order Items</h3>
                    {fields.map((field, index) => {
                        const lineError = Array.isArray(errors.orderLines) ? errors.orderLines[index] : null;
                        return (
                            <div key={field.id}>
                                <div className="order-line">
                                    <select className={`input${lineError?.productId ? ' has-error' : ''}`} {...register(`orderLines.${index}.productId`)}>
                                        <option value="">-- Select product --</option>
                                        {products.map((p) => <option key={p.id} value={p.id}>{p.name} - ${p.price.toFixed(2)} ({p.quantityStock} in stock)</option>)}
                                    </select>
                                    <input
                                        type="number"
                                        min="1"
                                        className={`input order-line-qty${lineError?.quantity ? ' has-error' : ''}`}
                                        placeholder="Qty"
                                        {...register(`orderLines.${index}.quantity`)}
                                    />
                                    {fields.length > 1 && (
                                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => remove(index)}>Remove</button>
                                    )}
                                </div>
                                {(lineError?.productId || lineError?.quantity) && (
                                    <p className="form-error">{lineError.productId?.message || lineError.quantity?.message}</p>
                                )}
                            </div>
                        );
                    })}
                    {errors.orderLines && !Array.isArray(errors.orderLines) && (
                        <p className="form-error">{errors.orderLines.message}</p>
                    )}

                    <button type="button" className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => append({ productId: '', quantity: 1 })}>
                        + Add another product
                    </button>

                    <div className="form-actions">
                        <button type="submit" className="btn" disabled={isSubmitting}>
                            {isSubmitting ? 'Submitting...' : 'Submit Order'}
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={() => navigate('/orders')}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default OrderForm;
