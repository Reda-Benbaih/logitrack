import React from "react";
import { useForm } from "react-hook-form";
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {useNavigate} from 'react-router-dom';

import API from '../../api/axiosInstance'
import { useAuth } from "../../context/AuthContext";

const schema = yup.object().shape({
    email : yup.string().email("invaid email adrres").required('email is required'),
    password : yup.string().min(6,'password shall contain at least 6 character').required('passord is required')
});

const Login = ()=>{
    const {login} = useAuth();
    const navigate = useNavigate();

    const {register ,handleSubmit,formState:{errors,isSubmitting}} = useForm({resolver : yupResolver(schema)});

    const onSubmit = (data) =>{
        API.post('/auth/login',data)
            .then((res) =>{
                login(res.data);
                navigate('/dashboard');
            }).catch((err)=>{
                alert(err.response?.data?.message || 'crendentials invalid')
            })
    }
    return(
        <div>
            <h2>logitrack login</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label>email</label>
                    <input type="email" {...register('email')}/>
                    {errors.email && <p>{errors.email.message}</p>}
                </div>
                
                <div>
                    <label >password</label>
                    <input type="password" {...register('password')}/>
                        {errors.password && <p >{errors.password.message}</p>}              
                </div>
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Logging in...' : 'Sign In'}
                </button>
            </form>
        </div>
    )
}

export default Login;



