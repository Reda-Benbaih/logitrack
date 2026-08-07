import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';

import API from '../../api/axiosInstance'
import { useAuth } from "../../context/AuthContext";
import './Auth.css';

const schema = yup.object().shape({
    email: yup.string().email("Invalid email address").required('Email is required'),
    password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(schema) });

    const onSubmit = (data) => {
        API.post('/auth/login', data)
            .then((res) => {
                login(res.data);
                navigate('/dashboard');
            }).catch((err) => {
                alert(err.response?.data || 'Invalid credentials');
            })
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h1>LogiTrack</h1>
                <p className="auth-subtitle">Sign in to your account</p>

                <form className="form" onSubmit={handleSubmit(onSubmit)}>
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

                    <button type="submit" className="btn" disabled={isSubmitting}>
                        {isSubmitting ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p className="auth-footer">
                    No account? <Link to="/register">Register</Link>
                </p>
            </div>
        </div>
    )
}

export default Login;
