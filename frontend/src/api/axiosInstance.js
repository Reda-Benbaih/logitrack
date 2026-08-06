import axios from 'axios';

const API = axios.create({
    baseURL:import.meta.env.VITE_API_BASE_URL,
    Headers:{
        'Content-Type':'application/json'
    },
});

API.interceptors.request.use(
    (config)=>{
        const token = localStorage.getItem('jwt_token');
    if (token){
        config.Headers.Authorization = `Bearer ${token}`;
    }
    return config;
    },
    (error)=>Promise.reject(error)   
);

API.interceptors.response.use(
    (response)=>response,
    (error) => {
        const status = error.response ? error.response.status : null ;
        if (status ===401){
            localStorage.removeItem('jwt_token');
            localStorage.removeItem('user_data');
            window.location.href = '/login'
        }else if (status ===403){
            window.location.href = '/access-denied';
        }
        return Promise.reject(error);
    }
);

export default API;