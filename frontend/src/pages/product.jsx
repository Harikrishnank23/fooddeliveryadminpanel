import React, { useEffect, useState } from 'react';
import { Products, Categories } from '../api/api';
import ProductForm from '../components/productForm';
import { FaBoxOpen, FaEdit, FaTrash } from 'react-icons/fa';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [edit, setEdit] = useState(null);

  const load = async () => {
    try {
      setProducts(await Products.list());
      setCategories(await Categories.list());
    } catch (err) {
      console.error('Failed to load products or categories:', err);
    }
  };

  useEffect(() => { load(); }, []);

  const create = async (data) => { await Products.create(data); load(); };
  const update = async (id, data) => { await Products.update(id, data); setEdit(null); load(); };
  const remove = async (id) => { if(!confirm('Delete product?')) return; await Products.remove(id); load(); };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif', background:'#f5f5f5', minHeight:'100vh' }}>
      <h2 style={{ marginBottom:'1.5rem', color:'#333' }}>Products</h2>

      {/* Product creation form */}
      <div style={{ marginBottom:'2rem', maxWidth:'600px' }}>
        <ProductForm categories={categories} onSubmit={create} />
      </div>

      {/* Products grid */}
      <div style={{
        display:'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap:'1.5rem'
      }}>
        {products.map(p => (
          <ProductCard
            key={p._id}
            product={p}
            categories={categories}
            onEdit={() => setEdit(p)}
            onDelete={() => remove(p._id)}
            isEditing={edit && edit._id === p._id}
            onUpdate={(data) => update(p._id, data)}
          />
        ))}
      </div>
    </div>
  );
};

const ProductCard = ({ product, categories, onEdit, onDelete, isEditing, onUpdate }) => (
  <div style={{
    background:'#fff',
    borderRadius:'12px',
    padding:'1.5rem',
    boxShadow:'0 6px 12px rgba(0,0,0,0.1)',
    display:'flex',
    flexDirection:'column',
    transition:'transform 0.3s, box-shadow 0.3s',
    cursor:'pointer',
    borderTop: '4px solid #4CAF50'
  }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.boxShadow = '0 12px 20px rgba(0,0,0,0.15)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 6px 12px rgba(0,0,0,0.1)';
    }}
  >
    <div style={{ display:'flex', alignItems:'center', marginBottom:'1rem' }}>
      <FaBoxOpen size={28} color='#4CAF50' style={{ marginRight:'0.75rem' }} />
      <h4 style={{ margin:0, fontSize:'1.2rem', fontWeight:'bold', color:'#333' }}>{product.name}</h4>
    </div>

    <p style={{ margin:'0.25rem 0', fontWeight:'600', color:'#2196F3' }}>Category: {product.categoryId?.name || '—'}</p>
    <p style={{ margin:'0.25rem 0', fontWeight:'600', color:'#FF9800' }}>Price: ₹{product.price}</p>
    <p style={{ margin:'0.25rem 0', fontWeight:'600', color:'#9C27B0' }}>Status: {product.status}</p>

    <div style={{ marginTop:'1rem', display:'flex', gap:'0.5rem' }}>
      <button style={{ ...buttonStyle, background:'#FF9800' }} onClick={onEdit}><FaEdit /> Edit</button>
      <button style={{ ...buttonStyle, background:'#f44336' }} onClick={onDelete}><FaTrash /> Delete</button>
    </div>

    {isEditing && <div style={{ marginTop:'1rem' }}>
      <ProductForm initial={product} categories={categories} onSubmit={onUpdate} />
    </div>}
  </div>
);

const buttonStyle = {
  padding:'0.4rem 0.8rem',
  border:'none',
  borderRadius:'6px',
  color:'#fff',
  cursor:'pointer',
  display:'flex',
  alignItems:'center',
  gap:'0.25rem',
  fontSize:'0.85rem',
  transition:'background 0.2s'
};

export default ProductsPage;
