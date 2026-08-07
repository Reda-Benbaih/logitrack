import React from "react";
import {Navigate,Outlet} from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const RoleGuard = ({allowedRoles}) =>{
    const {role} = useAuth();

    if(!role) return <Navigate to="/login" replace />
    if (!allowedRoles.includes(role)) return <Navigate to="/access-denied" replace />;

    return <Outlet/>
}
