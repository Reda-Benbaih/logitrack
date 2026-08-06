import React from "react";
import {Navigate,Outlet} from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const RoleGuard = ({alllowedRoles}) =>{
    const {role} = useAuth();

    if(!role) return <Navigate to="/login" replace />
    if (!alllowedRoles.includes(role)) return <Navigate to ="/access-denied" replace />;

    return <Outlet/>
}