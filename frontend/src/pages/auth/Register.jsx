import React from "react";
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import API from '../../api/axiosInstance';

const schema = yup.object().shape({
    name : yup.string().required("first name required"),
    lastName : yup.string().required('last name is required'),
    email : yup.string().email('invalid email').required('email is required'),
    password : yup.string().min(6,'password shal have at least 6 characterss').required('password required'),
    role: yup.string().oneOf(['ADMIN', 'MANAGER', 'AGENT'],"role").required('role is required'),
});

const Register = () =>{

    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors ,isSubmitting} } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {role: 'AGENT'},
    });

    const onSubmit = (data) =>{
        API.post('/auth/register',data)
            .then((res)=>{
                alert('registration successful');
                navigate('/login');
            }).catch((err)=>{
                alert(err.response?.data?.message || 'registration failed');
            })
    }
    return(
        <div>
            <h2>Register</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label>First Name</label>
                    <input type="text" {...register('name')}/>
                    {errors.name && <p>{errors.name.message}</p>}
                </div>
                <div>
                    <label>Last Name</label>
                    <input type="text" {...register('lastName')}/>
                    {errors.lastName && <p>{errors.lastName.message}</p>}
                </div>
                <div>
                    <label>Email</label>
                    <input type="email" {...register('email')}/>
                    {errors.email && <p>{errors.email.message}</p>}
                </div>
                <div>
                    <label>Password</label>
                    <input type="password" {...register('password')}/>
                    {errors.password && <p>{errors.password.message}</p>}
                </div>
                <div>
                    <label>Role</label>
                    <select {...register('role')}>
                        <option value="AGENT">Agent</option>
                        <option value="MANAGER">Manager</option>
                        <option value="ADMIN">Admin</option>
                    </select>
                    {errors.role && <p>{errors.role.message}</p>}
                </div>
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Registering...' : 'Register'}
                </button>
            </form>
        </div>
    );
};

export default Register;


