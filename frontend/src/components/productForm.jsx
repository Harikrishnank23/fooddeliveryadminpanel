import React, { useState, useEffect } from 'react';

const ProductForm = ({ onSubmit, initial, categories=[] }) => {
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [price, setPrice] = useState(0);
  const [status, setStatus] = useState('ACTIVE');

  useEffect(()=> {
    if (initial) {
      setName(initial.name||'');
      setCategoryId(initial.categoryId?._id || initial.categoryId || '');
      setPrice(initial.price || 0);
      setStatus(initial.status || 'ACTIVE');
    }
  }, [initial]);

  const submit = (e) => {
    e.preventDefault();
    onSubmit({ name, categoryId, price: Number(price), status });
    if (!initial) { setName(''); setCategoryId(''); setPrice(0); setStatus('ACTIVE'); }
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
      <select value={categoryId} onChange={e=>setCategoryId(e.target.value)} required>
        <option value="">Select Category</option>
        {categories.map(c=> <option key={c._id} value={c._id}>{c.name}</option>)}
      </select>
      <input type="number" placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} required />
      <select value={status} onChange={e=>setStatus(e.target.value)}>
        <option value="ACTIVE">ACTIVE</option>
        <option value="INACTIVE">INACTIVE</option>
      </select>
      <button type="submit">{initial ? 'Update' : 'Add'}</button>
    </form>
  );
};

export default ProductForm;
