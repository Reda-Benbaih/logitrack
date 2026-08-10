import React from "react";
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import API from '../../api/axiosInstance';
import './Auth.css';

const ROLES = ['ADMIN', 'MANAGER', 'AGENT'];

const schema = yup.object().shape({
    nom: yup.string().required('Last name is required'),
    prenom: yup.string().required('First name is required'),
    email: yup.string().email('Invalid email').required('Email is required'),
    password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    role: yup.string().oneOf(ROLES, 'Role is required').required('Role is required'),
});

const Register = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: { role: 'AGENT' },
    });

    const onSubmit = (data) => {
        API.post('/auth/register', data)
            .then(() => {
                alert('Registration successful, you can now sign in.');
                navigate('/login');
            }).catch((err) => {
                alert(err.response?.data || 'Registration failed');
            })
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h1>LogiTrack</h1>
                <p className="auth-subtitle">Create your account</p>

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
                        <label>Password</label>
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

                    <button type="submit" className="btn" disabled={isSubmitting}>
                        {isSubmitting ? 'Registering...' : 'Register'}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
