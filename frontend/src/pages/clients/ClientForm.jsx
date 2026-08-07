import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useParams, Link } from 'react-router-dom';
import API from '../../api/axiosInstance';
import Loader from '../../components/common/Loader';
import './ClientForm.css';

const schema = yup.object().shape({
    name: yup.string().required('Name is required'),
    email: yup.string().email('Invalid email address').required('Email is required'),
    phone: yup.string().nullable(),
    city: yup.string().nullable(),
});

const ClientForm = () => {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(isEdit);

    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(schema) });

    useEffect(() => {
        if (isEdit) {
            API.get(`/clients/${id}`)
                .then((res) => reset(res.data))
                .catch((err) => alert(err.response?.data || 'Failed to load client'))
                .finally(() => setLoading(false));
        }
    }, [id]);

    const onSubmit = (data) => {
        const payload = { ...data, phone: data.phone ? Number(data.phone) : null };
        const request = isEdit ? API.put(`/clients/${id}`, payload) : API.post('/clients', payload);
        request
            .then(() => navigate('/clients'))
            .catch((err) => alert(err.response?.data || 'Failed to save client'));
    };

    if (loading) return <div className="page"><Loader label="Loading client..." /></div>;

    return (
        <div className="page">
            <div className="page-header">
                <h1>{isEdit ? 'Edit Client' : 'Add Client'}</h1>
                <Link className="btn btn-secondary" to="/clients">Back to list</Link>
            </div>

            <div className="card client-form-card">
                <form className="form" onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" className={`input${errors.name ? ' has-error' : ''}`} {...register('name')} />
                        {errors.name && <p className="form-error">{errors.name.message}</p>}
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" className={`input${errors.email ? ' has-error' : ''}`} {...register('email')} />
                        {errors.email && <p className="form-error">{errors.email.message}</p>}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Phone</label>
                            <input type="text" className="input" {...register('phone')} />
                        </div>
                        <div className="form-group">
                            <label>City</label>
                            <input type="text" className="input" {...register('city')} />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn" disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Client'}
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={() => navigate('/clients')}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ClientForm;
