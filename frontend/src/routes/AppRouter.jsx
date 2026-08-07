import React from "react";
import { BrowserRouter,Routes,Route,Navigate } from "react-router-dom";

import { ProtectedRoute } from "../components/guards/ProtectedRoute";
import { RoleGuard } from "../components/guards/RoleGuard";

import AccessDenied from "../pages/status/AccesDenied";
import NotFound from "../pages/status/NotFound";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import MainLayout from "../components/layout/MainLayout";

import Dashboard from "../pages/dashboard/Dashboard";
import Clients from "../pages/clients/Clients";
import Products from "../pages/products/Products";
import Orders from "../pages/orders/Orders";

const Users = () => <h2>user management reserver for admin</h2>


export const AppRouter = () =>{
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login/>}></Route>
                <Route path="/register" element ={<Register/>}></Route>
                <Route path="/access-denied" element={<AccessDenied/>}></Route>

                <Route element = {<ProtectedRoute/>}>
                    <Route path = "/dashboard" element= {<Dashboard/>}></Route>
                    <Route path="/clients" element= {<Clients/>}></Route>
                    <Route path="/products" element = {<Products/>}></Route>
                    <Route path="/orders" elemt ={<Products/>}></Route>

                    <Route element={<RoleGuard allowedRoles={['ADMIN']}/>}>
                        <Route path="/users" element={<Users/>}></Route>
                    </Route>

                </Route>

                <Route path="/" element={<Navigate to="dashboard" replace/>}></Route>
                <Route path = "*" element= {<NotFound/>}></Route>

            </Routes>
        </BrowserRouter>
    );
}
