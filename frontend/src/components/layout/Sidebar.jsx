import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { isAdmin } from '../../utils/roles';
import './Sidebar.css';

const links = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/clients', label: 'Clients' },
    { to: '/products', label: 'Products' },
    { to: '/orders', label: 'Orders' },
];

const Sidebar = () => {
    const { role } = useAuth();

    return (
        <aside className="sidebar">
            <nav className="sidebar-nav">
                {links.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) => 'sidebar-link' + (isActive ? ' active' : '')}
                    >
                        {link.label}
                    </NavLink>
                ))}
                {isAdmin(role) && (
                    <NavLink to="/users" className={({ isActive }) => 'sidebar-link' + (isActive ? ' active' : '')}>
                        Users
                    </NavLink>
                )}
                <NavLink to="/profile" className={({ isActive }) => 'sidebar-link' + (isActive ? ' active' : '')}>
                    Profile
                </NavLink>
            </nav>
        </aside>
    );
};

export default Sidebar;
