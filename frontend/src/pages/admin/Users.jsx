import React, { useEffect, useState } from 'react';
import API from '../../api/axiosInstance';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = () => {
        API.get('/users')
            .then((res) => {
                setUsers(res.data);
                setLoading(false);
            })
            .catch((err) => {
                alert(err.response?.data?.message || 'Failed to fetch users');
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleRoleChange = (userId, newRole) => {
        API.patch(`/users/${userId}/role`, { role: newRole })
            .then(() => {fechUsers();})
            .catch((err) => {
                alert(err.response?.data?.message || 'Failed to update user role');
            });
    };

    const handleDelete = (userId) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            API.delete(`/users/${userId}`)
                .then(() => {
                    fetchUsers();
                })
                .catch((err) => {
                    alert(err.response?.data?.message || 'Failed to delete user');
                });
        }
    };

    return (
        <div>
      <h2>User Management (Admin Only)</h2>

      {loading ? (
        <p>Loading user list...</p>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="6">No users found.</td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.nom}</td>
                  <td>{u.prenom}</td>
                  <td>{u.email}</td>
                  <td>
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                    >
                      <option value="AGENT">AGENT</option>
                      <option value="MANAGER">MANAGER</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                  <td>
                    <button onClick={() => handleDelete(u.id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
    );
};

export default Users;