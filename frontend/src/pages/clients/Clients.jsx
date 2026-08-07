import React, { useEffect, useState } from 'react';
import API from '../../api/axiosInstance';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object().shape({
    nom: yup.string().required('First name is required'),
    email: yup.string().email('Invalid email address').required('Email is required'),
    telephone: yup.string().required('Telephone is required'),
});

const Clients = () => {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);

    const { register, handleSubmit, formState: { errors}, reset } = useForm({resolver: yupResolver(schema)});

    const fetchClients = () => {
        API.get('/clients')
            .then((res) => {
                setClients(res.data);
                setLoading(false);
            })
            .catch((err) => {
                alert(err.response?.data?.message || 'Failed to fetch clients');
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchClients();
    }, []);
    
    const onSubmit = (data) => {
        API.post('/clients', data)
            .then((res) => {
                reset();
                fetchClients();
            })
            .catch((err) => {
                alert(err.response?.data?.message || 'Failed to add client');
            });
    }

    const handleDelete = (clientId) => {
        if (window.confirm('Are you sure you want to delete this client?')) {
            API.delete(`/clients/${clientId}`)
                .then(()=> fetchClients())
                .catch((err) => {
                    alert(err.response?.data?.message || 'Failed to delete client');
                });
        }
    }
    return (
        <div>
            <h2>client Management</h2>
            <div>
        <h3>Add New Client</h3>
        <form onSubmit={handleSubmit(onSubmit)} >
          <div>
            <input type="text" placeholder="Nom" {...register('nom')}/>
            {errors.nom && <p>{errors.nom.message}</p>}
          </div>

          <div>
            <input type="email" placeholder="Email" {...register('email')}/>
            {errors.email && <p>{errors.email.message}</p>}
          </div>

          <div>
            <input type="text" placeholder="Telephone" {...register('telephone')}/>
            {errors.telephone && <p>{errors.telephone.message}</p>}
          </div>

          <button type="submit">
            Add Client
          </button>
        </form>
      </div>

      <h3>Client List</h3>
      {loading ? (
        <p>Loading clients...</p>
      ) : (
        <table border="1" cellPadding="10" >
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Email</th>
              <th>Telephone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.length === 0 ? (
              <tr>
                <td colSpan="5">No clients found.</td>
              </tr>
            ) : (
              clients.map((client) => (
                <tr key={client.id}>
                  <td>{client.id}</td>
                  <td>{client.nom}</td>
                  <td>{client.email}</td>
                  <td>{client.telephone}</td>
                  <td>
                    <button 
                      onClick={() => handleDelete(client.id)}
                    >
                      Delete
                    </button>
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

export default Clients;