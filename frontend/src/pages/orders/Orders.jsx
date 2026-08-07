import React, { useEffect, useState } from 'react';
import API from '../../api/axiosInstance';
import { useForm, useFieldArray } from 'react-hook-form';

const Orders = () => {

    const [orders, setOrders] = useState([]);
    const [clients, setClients] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const { register, handleSubmit, control, formState: { errors }, reset } = useForm({
        defaultValues: {
            clientId: '',
            items: [{ productId: '', quantity: 1 }]
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'items'
    });

    const fetchData = () => {
        Promise.all([
            API.get('/orders'),
            API.get('/clients'),
            API.get('/products')
        ])
        .then(([ordersRes, clientsRes, productsRes]) => {
            setOrders(ordersRes.data);
            setClients(clientsRes.data);
            setProducts(productsRes.data);
            setLoading(false);
        })
        .catch((err) => {
            alert(err.response?.data?.message || 'Failed to fetch data');
            setLoading(false);
        });
    };

    useEffect(() => {
        fetchData();
    }, []);

    const onSubmit = (data) => {
        API.post('/orders', data)
            .then(()=> {
                reset({clientId: '', items: [{ productId: '', quantity: 1 }]});
                fetchData();
            })
            .catch((err) => {
                alert(err.response?.data?.message || 'Failed to create order');
            });
    };

    const handleStatusChange = (orderId, newStatus) => {
        API.patch(`/orders/${orderId}/status`, { status})
            .then(() => {
                fetchData();
            })
            .catch((err) => {
                alert(err.response?.data?.message || 'Failed to update order status');
            });
    };
    return (
        <div>
      <h2>Order Management</h2>

      <div>
        <h3>Create New Order</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label>Select Client: </label>
            <select {...register('clientId', { required: true })}>
              <option value="">-- Choose Client --</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>{c.nom} ({c.email})</option>
              ))}
            </select>
          </div>

          <h4>Order Items</h4>
          {fields.map((field, index) => (
            <div key={field.id}>
              <select {...register(`items.${index}.productId`, { required: true })}>
                <option value="">-- Select Product --</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>{p.nom} - ${p.prix}</option>
                ))}
              </select>

              <input
                type="number"
                min="1"
                placeholder="Quantity"
                {...register(`items.${index}.quantite`, { required: true, valueAsNumber: true })}
              />

              {fields.length > 1 && (
                <button type="button" onClick={() => remove(index)}>Remove Item</button>
              )}
            </div>
          ))}

          <button type="button" onClick={() => append({ productId: '', quantite: 1 })}>
            + Add Another Product
          </button>

          <br /><br />
          <button type="submit">Submit Order</button>
        </form>
      </div>

      <h3>Order History</h3>
      {loading ? (
        <p>Loading orders...</p>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th>ID</th>
              <th>Client</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="4">No orders found.</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.client?.nom || order.clientId}</td>
                  <td>{order.status}</td>
                  <td>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="CONFIRMED">CONFIRMED</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
    )
}

export default Orders;