import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const roleBadgeClass = (role) => {
    if (role === 'ADMIN') return 'badge badge-admin';
    if (role === 'MANAGER') return 'badge badge-manager';
    return 'badge badge-agent';
};

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="navbar">
            <div className="navbar-brand">LogiTrack</div>
            <div className="navbar-user">
                {user && (
                    <>
                        <span className="navbar-username">{user.prenom} {user.nom}</span>
                        <span className={roleBadgeClass(user.role)}>{user.role}</span>
                        <button className="btn btn-secondary btn-sm" onClick={handleLogout}>Logout</button>
                    </>
                )}
            </div>
        </header>
    );
};

export default Navbar;
