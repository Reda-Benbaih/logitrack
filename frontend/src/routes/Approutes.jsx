import React from "react";
import { BrowserRouter,Routes,Route,Navigate } from "react-router-dom";

import { ProtectedRoute } from "../components/guards/ProtectedRoute";
import { RoleGuard } from "../components/guards/RoleGuard";

import AccessDenied from "../pages/status/AccesDenied";
import NotFound from "../pages/status/NotFound";


const Login = ()