import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useParams, Link } from 'react-router-dom';
import API from '../../api/axiosInstance';
import Loader from '../../components/common/Loader';
import './UserForm.css';

const ROLES = ['ADMIN', 'MANAGER', 'AGENT'];

const buildSchema = (isEdit) => yup.object().shape({
    nom: yup.string().required('Last name is required'),
    prenom: yup.string().required('First name is required'),
    email: yup.string().email('Invalid email').required('Email is required'),
    password: isEdit
        ? yup.string().transform((v) => v || undefined).min(6, 'At least 6 characters')
        : yup.string().min(6, 'At least 6 characters').required('Password is required'),
    role: yup.string().oneOf(ROLES, 'Role is required').required('Role is required'),
});

const UserForm = () => {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(isEdit);

    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
        resolver: yupResolver(buildSchema(isEdit)),
        defaultValues: { role: 'AGENT' },
    });

    useEffect(() => {
        if (isEdit) {
            API.get(`/users/${id}`)
                .then((res) => reset({ ...res.data, password: '' }))
                .catch((err) => alert(err.response?.data || 'Failed to load user'))
                .finally(() => setLoading(false));
        }
    }, [id]);

    const onSubmit = (data) => {
        const payload = { ...data };
        if (isEdit && !payload.password) delete payload.password;
        const request = isEdit ? API.put(`/users/${id}`, payload) : API.post('/users', payload);
        request
            .then(() => navigate('/users'))
            .catch((err) => alert(err.response?.data || 'Failed to save user'));
    };

    if (loading) return <div className="page"><Loader label="Loading user..." /></div>;

    return (
        <div className="page">
            <div className="page-header">
                <h1>{isEdit ? 'Edit User' : 'Add User'}</h1>
                <Link className="btn btn-secondary" to="/users">Back to list</Link>
            </div>

            <div className="card user-form-card">
                <form className="form" onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>First Name</label>
                            <input type="text" className={`input${errors.prenom ? ' has-error' : ''}`} {...register('prenom')} />
                            {errors.prenom && <p className="form-error">{errors.prenom.message}</p>}
                        </div>
                        <div className="form-group">
                            <label>Last Name</label>
                            <input type="text" className={`input${errors.nom ? ' has-error' : ''}`} {...register('nom')} />
                            {errors.nom && <p className="form-error">{errors.nom.message}</p>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" className={`input${errors.email ? ' has-error' : ''}`} {...register('email')} />
                        {errors.email && <p className="form-error">{errors.email.message}</p>}
                    </div>

                    <div className="form-group">
                        <label>Password {isEdit && <span className="text-muted">(leave blank to keep current)</span>}</label>
                        <input type="password" className={`input${errors.password ? ' has-error' : ''}`} {...register('password')} />
                        {errors.password && <p className="form-error">{errors.password.message}</p>}
                    </div>

                    <div className="form-group">
                        <label>Role</label>
                        <select className={`input${errors.role ? ' has-error' : ''}`} {...register('role')}>
                            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                        </select>
                        {errors.role && <p className="form-error">{errors.role.message}</p>}
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn" disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Add User'}
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={() => navigate('/users')}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserForm;
