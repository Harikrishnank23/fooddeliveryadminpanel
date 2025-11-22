import React, { useEffect, useState } from 'react';
import { Dashboard as DashboardAPI } from '../api/api';
import { FaUsers, FaBoxOpen, FaShoppingCart, FaRupeeSign } from 'react-icons/fa';

const Dashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    DashboardAPI.summary()
      .then(setData)
      .catch(err => console.error('Failed to load dashboard:', err));
  }, []);

  if (!data) return <div>Loading...</div>;

  return (
    <div
      style={{
        minHeight: '100vh',          // full page height
        padding: '2rem',
        fontFamily: 'Arial, sans-serif',
        background: '#f5f5f5',       // light background for page
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}
    >
      <h2 style={{ marginBottom: '2rem', color: '#333' }}>Dashboard</h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)', // 2 columns
          gridTemplateRows: 'repeat(2, 1fr)',    // 2 rows
          gap: '2rem',
          width: '100%',
          maxWidth: '900px',                     // limit content width
        }}
      >
        <Card title="Users" value={data.totalUsers} icon={<FaUsers size={40} color="#4CAF50" />} color="#E8F5E9" />
        <Card title="Products" value={data.totalProducts} icon={<FaBoxOpen size={40} color="#2196F3" />} color="#E3F2FD" />
        <Card title="Orders" value={data.totalOrders} icon={<FaShoppingCart size={40} color="#FF9800" />} color="#FFF3E0" />
        <Card title="Revenue" value={`₹ ${data.totalRevenue}`} icon={<FaRupeeSign size={40} color="#9C27B0" />} color="#F3E5F5" />
      </div>
    </div>
  );
};

const Card = ({ title, value, icon, color }) => (
  <div
    style={{
      background: color,
      padding: '2rem',
      borderRadius: '12px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      boxShadow: '0 6px 12px rgba(0,0,0,0.1)',
      transition: 'transform 0.2s',
      cursor: 'pointer',
    }}
    onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
    onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
  >
    <div>{icon}</div>
    <h4 style={{ margin: '0.75rem 0 0.25rem', color: '#333', fontSize: '1.1rem' }}>{title}</h4>
    <div style={{ fontSize: '2rem', fontWeight: 700, color: '#000' }}>{value}</div>
  </div>
);

export default Dashboard;
