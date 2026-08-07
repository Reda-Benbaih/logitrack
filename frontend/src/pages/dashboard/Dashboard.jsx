import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user, role } = useAuth();

  return (
    <div>
      <h1>Welcome back, {user?.prenom || 'User'}!</h1>
      <p>
        Logged in as: <strong>{user?.email}</strong> | Role: <span>{role}</span>
      </p>

      <div>
        <div>
          <h3>Clients</h3>
          <p>Manage customer profiles and contacts</p>
          <Link to="/clients">View Clients</Link>
        </div>

        <div>
          <h3>Products</h3>
          <p>Browse stock inventory and pricing.</p>
          <Link to="/products">View Products</Link>
        </div>

        <div>
          <h3>Orders</h3>
          <p>Track purchase orders and delivery status.</p>
          <Link to="/orders">View Orders</Link>
        </div>

        {role === 'ADMIN' && (
          <div >
            <h3>Admin Panel</h3>
            <p>Manage application users and system permissions.</p>
            <Link to="/users">Manage Users</Link>
          </div>
        )}
      </div>
    </div>
  );
}
export default Dashboard;