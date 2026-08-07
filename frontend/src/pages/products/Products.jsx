import React, { useEffect, useState } from 'react';
import API from '../../api/axiosInstance';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object().shape({
    nom: yup.string().required("First name is required"),
    description: yup.string().required('Description is required'),
    prix: yup.number().typeError('Price must be a number').required('Price is required'),
    quantityStock: yup.number()
    .typeError('Quantity in stock must be a number')
    .required('Quantity in stock is required'),
});

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const { register, handleSubmit, formState: { errors }, reset } = useForm({ resolver: yupResolver(schema) });

    const fetchProducts = () => {
        API.get('/products')
            .then((res) => {
                setProducts(res.data);
                setLoading(false);
            })
            .catch((err) => {
                alert(err.response?.data?.message || 'Failed to fetch products');
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const onSubmit = (data) => {
        API.post('/products', data)
            .then((res) => {
                reset();
                fetchProducts();
            })
            .catch((err) => {
                alert(err.response?.data?.message || 'Failed to add product');
            });
    };

    const handleDelete = (productId) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            API.delete(`/products/${productId}`)
                .then(() => {
                    fetchProducts();
                })
                .catch((err) => {
                    alert(err.response?.data?.message || 'Failed to delete product');
                });
        }
    };
    return (
        <div>
            <h2>Product Management</h2>
            <div>
        <h3>Add New Product</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div>
            <input type="text" placeholder="Product Name" {...register('nom')} />
            {errors.nom && <p>{errors.nom.message}</p>}
          </div>

          <div>
            <input type="text" placeholder="Description" {...register('description')} />
            {errors.description && <p>{errors.description.message}</p>}
          </div>

          <div>
            <input type="number" step="0.01" placeholder="Price" {...register('prix')} />
            {errors.prix && <p>{errors.prix.message}</p>}
          </div>

          <div>
            <input type="number" placeholder="Stock Quantity" {...register('quantiteStock')} />
            {errors.quantiteStock && <p>{errors.quantiteStock.message}</p>}
          </div>

          <button type="submit">Add Product</button>
        </form>
      </div>

      {/* Products Table */}
      <h3>Product List</h3>
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="6">No products found.</td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.nom}</td>
                  <td>{product.description}</td>
                  <td>{product.prix}</td>
                  <td>{product.quantiteStock}</td>
                  <td>
                    <button onClick={() => handleDelete(product.id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
    )
};