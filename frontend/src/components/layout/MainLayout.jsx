import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext'

const MainLayout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div>
            <header>
                <h1>My App</h1>
                <nav>
                    <Link to="/">Home</Link>
                    {user && (
                        <>
                            <Link to="/profile">Profile</Link>
                            <button onClick={handleLogout}>Logout</button>
                        </>
                    )}
                </nav>
            </header>
            <main>
                <Outlet />
            </main>
        </div>
    );
};
export default MainLayout;