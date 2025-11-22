import React from 'react';

const Nav = ({ onNavigate }) => {
  return (
    <nav style={{ display:'flex', gap:8, padding:12, background:'#111', color:'#fff' }}>
      <button onClick={()=>onNavigate('dashboard')}>Dashboard</button>
      <button onClick={()=>onNavigate('users')}>Users</button>
      <button onClick={()=>onNavigate('categories')}>Categories</button>
      <button onClick={()=>onNavigate('products')}>Products</button>
      <button onClick={()=>onNavigate('orders')}>Orders</button>
    </nav>
  );
};

export default Nav;
