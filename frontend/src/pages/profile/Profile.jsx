import React from 'react';
import { useAuth } from '../../context/AuthContext';
import './Profile.css';

const roleBadgeClass = (role) => {
    if (role === 'ADMIN') return 'badge badge-admin';
    if (role === 'MANAGER') return 'badge badge-manager';
    return 'badge badge-agent';
};

const Profile = () => {
    const { user, role } = useAuth();

    return (
        <div className="page">
            <div className="page-header">
                <h1>My Profile</h1>
            </div>

            <div className="card profile-card">
                <div className="detail-list">
                    <div className="detail-row"><span className="label">First name</span><span className="value">{user?.prenom}</span></div>
                    <div className="detail-row"><span className="label">Last name</span><span className="value">{user?.nom}</span></div>
                    <div className="detail-row"><span className="label">Email</span><span className="value">{user?.email}</span></div>
                    <div className="detail-row">
                        <span className="label">Role</span>
                        <span className="value"><span className={roleBadgeClass(role)}>{role}</span></span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
