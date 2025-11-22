import React, { useState } from 'react';

const UserForm = ({ initial = {}, onSubmit }) => {
  const [name, setName] = useState(initial.name || '');
  const [email, setEmail] = useState(initial.email || '');
  const [mobile, setMobile] = useState(initial.mobile || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !mobile) return alert('Please fill all fields');
    onSubmit({ name, email, mobile });
    setName('');
    setEmail('');
    setMobile('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={inputStyle}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
      />
      <input
        type="text"
        placeholder="Mobile"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        style={inputStyle}
      />
      <button type="submit" style={buttonStyle}>Add</button>
    </form>
  );
};

const inputStyle = {
  padding: '0.5rem 0.75rem',
  borderRadius: '6px',
  border: '1px solid #ccc',
  flex: '1 1 150px', // makes inputs flexible but not too small
};

const buttonStyle = {
  padding: '0.55rem 1rem',
  border: 'none',
  borderRadius: '6px',
  background: '#2196F3',
  color: '#fff',
  fontWeight: 'bold',
  cursor: 'pointer',
  flexShrink: 0,
};

export default UserForm;
