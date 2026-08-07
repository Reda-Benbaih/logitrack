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
import ClientDetails from "../pages/clients/ClientDetails";
import ClientForm from "../pages/clients/ClientForm";

import Products from "../pages/products/Products";
import ProductDetails from "../pages/products/ProductDetails";
import ProductForm from "../pages/products/ProductForm";

import Orders from "../pages/orders/Orders";
import OrderDetails from "../pages/orders/OrderDetails";
import OrderForm from "../pages/orders/OrderForm";

import Users from "../pages/admin/Users";
import UserForm from "../pages/admin/UserForm";

import Profile from "../pages/profile/Profile";

export const AppRouter = () =>{
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login/>}></Route>
                <Route path="/register" element ={<Register/>}></Route>
                <Route path="/access-denied" element={<AccessDenied/>}></Route>

                <Route element={<ProtectedRoute/>}>
                    <Route element={<MainLayout/>}>
                        <Route path="/dashboard" element={<Dashboard/>}></Route>

                        <Route path="/clients" element={<Clients/>}></Route>
                        <Route path="/clients/new" element={<ClientForm/>}></Route>
                        <Route path="/clients/:id" element={<ClientDetails/>}></Route>
                        <Route path="/clients/:id/edit" element={<ClientForm/>}></Route>

                        <Route path="/products" element={<Products/>}></Route>
                        <Route path="/products/new" element={<ProductForm/>}></Route>
                        <Route path="/products/:id" element={<ProductDetails/>}></Route>
                        <Route path="/products/:id/edit" element={<ProductForm/>}></Route>

                        <Route path="/orders" element={<Orders/>}></Route>
                        <Route path="/orders/new" element={<OrderForm/>}></Route>
                        <Route path="/orders/:id" element={<OrderDetails/>}></Route>

                        <Route path="/profile" element={<Profile/>}></Route>

                        <Route element={<RoleGuard allowedRoles={['ADMIN']}/>}>
                            <Route path="/users" element={<Users/>}></Route>
                            <Route path="/users/new" element={<UserForm/>}></Route>
                            <Route path="/users/:id/edit" element={<UserForm/>}></Route>
                        </Route>
                    </Route>
                </Route>

                <Route path="/" element={<Navigate to="/dashboard" replace/>}></Route>
                <Route path="*" element={<NotFound/>}></Route>

            </Routes>
        </BrowserRouter>
    );
}
