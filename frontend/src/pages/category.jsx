import React, { useEffect, useState } from 'react';
import { Categories } from '../api/api';
import CategoryForm from '../components/categoryForm';
import { FaTags, FaEdit, FaTrash } from 'react-icons/fa';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [edit, setEdit] = useState(null);

  const load = () => Categories.list().then(setCategories).catch(err => console.error(err));

  useEffect(() => { load(); }, []);

  const create = async (data) => { await Categories.create(data); load(); };
  const update = async (id, data) => { await Categories.update(id, data); setEdit(null); load(); };
  const remove = async (id) => { if (!confirm('Delete category?')) return; await Categories.remove(id); load(); };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif', background:'#f5f5f5', minHeight:'100vh' }}>
      <h2 style={{ marginBottom:'1.5rem', color:'#333' }}>Categories</h2>

      {/* Category creation form */}
      <div style={{ marginBottom:'2rem', maxWidth:'500px' }}>
        <CategoryForm onSubmit={create} />
      </div>

      {/* Categories grid */}
      <div style={{
        display:'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap:'1.5rem'
      }}>
        {categories.map(c => (
          <CategoryCard 
            key={c._id}
            category={c} 
            onEdit={() => setEdit(c)} 
            onDelete={() => remove(c._id)}
            isEditing={edit && edit._id === c._id}
            onUpdate={(data) => update(c._id, data)}
          />
        ))}
      </div>
    </div>
  );
};

const CategoryCard = ({ category, onEdit, onDelete, isEditing, onUpdate }) => (
  <div style={{
    background:'#fff',
    borderRadius:'12px',
    padding:'1.5rem',
    boxShadow:'0 6px 12px rgba(0,0,0,0.1)',
    display:'flex',
    flexDirection:'column',
    transition:'transform 0.3s, box-shadow 0.3s',
    cursor:'pointer',
    borderTop: '4px solid #FF9800'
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
      <FaTags size={28} color='#FF9800' style={{ marginRight:'0.75rem' }} />
      <h4 style={{ margin:0, fontSize:'1.2rem', fontWeight:'bold', color:'#333' }}>{category.name}</h4>
    </div>
    <p style={{ margin:'0.25rem 0', fontWeight:'600', color:'#555' }}>{category.description}</p>
    <div style={{ marginTop:'1rem', display:'flex', gap:'0.5rem' }}>
      <button style={{ ...buttonStyle, background:'#FF9800' }} onClick={onEdit}><FaEdit /> Edit</button>
      <button style={{ ...buttonStyle, background:'#f44336' }} onClick={onDelete}><FaTrash /> Delete</button>
    </div>
    {isEditing && <div style={{ marginTop:'1rem' }}>
      <CategoryForm initial={category} onSubmit={onUpdate} />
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

export default CategoriesPage;
