import React, { useEffect, useState } from 'react';
import { Orders, Users, Products } from '../api/api';
import OrderForm from '../components/orderForm';
import { FaShoppingCart, FaUser } from 'react-icons/fa';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);

  const loadAll = async () => {
    try {
      setOrders(await Orders.list());
      setUsers(await Users.list());
      setProducts(await Products.list());
    } catch (err) {
      console.error('Failed to load orders/users/products:', err);
    }
  };

  useEffect(()=>{ loadAll(); }, []);

  const create = async (payload) => { await Orders.create(payload); loadAll(); };

  return (
    <div style={{ padding:'2rem', fontFamily:'Arial, sans-serif', background:'#f5f5f5', minHeight:'100vh' }}>
      <h2 style={{ marginBottom:'1.5rem', color:'#333' }}>Orders</h2>

      {/* Order creation form */}
      <div style={{ marginBottom:'2rem', maxWidth:'700px' }}>
        <OrderForm users={users} products={products} onSubmit={create} />
      </div>

      {/* Orders grid */}
      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(4, 1fr)',
        gap:'1.5rem'
      }}>
        {orders.map(o => (
          <OrderCard key={o._id} order={o} />
        ))}
      </div>
    </div>
  );
};

const OrderCard = ({ order }) => (
  <div
    style={{
      background: '#fff',
      borderRadius: '12px',
      padding: '1.5rem',
      boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'transform 0.3s, box-shadow 0.3s',
      cursor: 'pointer'
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.boxShadow = '0 12px 20px rgba(0,0,0,0.15)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.12)';
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
      <FaUser size={24} color='#2196F3' style={{ marginRight: '0.5rem' }} />
      <h4 style={{ margin: 0, fontWeight: 'bold', fontSize: '1.1rem', color: '#333' }}>
        {order.userId?.name || 'Unknown User'}
      </h4>
    </div>

    <p style={{ margin: '0.25rem 0', color: '#555', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
      <FaShoppingCart /> 
      <span style={{ fontWeight: 'bold', color: '#FF5722' }}>₹{order.totalAmount}</span> — 
      <span style={{ fontWeight: '600', color: '#333' }}>
        {new Date(order.orderDate).toLocaleString()}
      </span>
    </p>

    <div style={{ marginTop: '0.5rem', fontSize: '0.95rem', color: '#555' }}>
      <ul style={{ paddingLeft: '1rem', margin: 0 }}>
        {order.items.map(it => (
          <li key={it._id || it.productId._id} style={{ marginBottom: '0.25rem' }}>
            <span style={{ fontWeight: 'bold', color: '#4CAF50' }}>
              {it.productId?.name || it.productId}
            </span> 
            x <span style={{ fontWeight: '600' }}>{it.quantity}</span> 
            @ <span style={{ fontWeight: 'bold', color: '#FF5722' }}>₹{it.price}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default OrdersPage;
