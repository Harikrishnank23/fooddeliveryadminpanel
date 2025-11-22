import React, { useEffect, useState } from 'react';
import { Users } from '../api/api';
import UserForm from '../components/userForm.jsx';
import { FaEdit, FaTrash } from 'react-icons/fa';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [edit, setEdit] = useState(null);

  const load = () => Users.list().then(setUsers).catch(err => console.error(err));
  useEffect(() => { load(); }, []);

  const onCreate = async (payload) => { await Users.create(payload); load(); };
  const onUpdate = async (id, payload) => { await Users.update(id, payload); setEdit(null); load(); };
  const onDelete = async (id) => { if(!confirm('Delete user?')) return; await Users.remove(id); load(); };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif', background:'#f5f5f5', minHeight:'100vh' }}>
      <h2 style={{ marginBottom:'1.5rem', color:'#333' }}>Users</h2>

      {/* User creation form */}
      <div style={{ marginBottom:'2rem', maxWidth:'500px' }}>
        <UserForm onSubmit={onCreate} />
      </div>

      {/* Users grid */}
      <div style={{
        display:'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap:'1.5rem'
      }}>
        {users.map(u => (
          <UserCard 
            key={u._id}
            user={u} 
            onEdit={()=>setEdit(u)} 
            onDelete={()=>onDelete(u._id)}
            isEditing={edit && edit._id === u._id}
            onUpdate={(data)=>onUpdate(u._id,data)}
          />
        ))}
      </div>
    </div>
  );
};

const UserCard = ({ user, onEdit, onDelete, isEditing, onUpdate }) => (
  <div style={{
    background:'#fff',
    borderRadius:'12px',
    padding:'1.5rem',
    boxShadow:'0 6px 12px rgba(0,0,0,0.1)',
    display:'flex',
    flexDirection:'column',
    justifyContent:'space-between',
    transition:'transform 0.3s, box-shadow 0.3s',
    cursor:'pointer',
    borderTop: '4px solid #2196F3',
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
    {/* Header with colored initial circle */}
    <div style={{ display:'flex', alignItems:'center', marginBottom:'1rem' }}>
      <div style={{
        width:40,
        height:40,
        borderRadius:'50%',
        background:'#2196F3',
        color:'#fff',
        display:'flex',
        alignItems:'center',
        justifyContent:'center',
        marginRight:'0.75rem',
        fontWeight:'bold',
        fontSize:'1rem'
      }}>
        {user.name[0].toUpperCase()}
      </div>
      <h4 style={{ margin:0, fontSize:'1.15rem', fontWeight:'bold', color:'#333' }}>{user.name}</h4>
    </div>

    {/* User details - bold & attractive */}
    <p style={{ margin:'0.25rem 0', color:'#000', fontWeight:'600', fontSize:'0.95rem' }}>
      <span style={{ color:'#2196F3' }}>Email:</span> {user.email}
    </p>
    <p style={{ margin:'0.25rem 0', color:'#000', fontWeight:'600', fontSize:'0.95rem' }}>
      <span style={{ color:'#FF9800' }}>Mobile:</span> {user.mobile}
    </p>

    {/* Action buttons */}
    <div style={{ marginTop:'1rem', display:'flex', gap:'0.5rem' }}>
      <button style={{ ...buttonStyle, background:'#FF9800' }} onClick={onEdit}><FaEdit /> Edit</button>
      <button style={{ ...buttonStyle, background:'#f44336' }} onClick={onDelete}><FaTrash /> Delete</button>
    </div>

    {/* Inline edit form */}
    {isEditing && <div style={{ marginTop:'1rem' }}>
      <UserForm initial={user} onSubmit={onUpdate} />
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

export default UsersPage;
