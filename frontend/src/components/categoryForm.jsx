import React, { useState, useEffect } from 'react';

const CategoryForm = ({ onSubmit, initial }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  useEffect(()=> {
    if (initial) {
      setName(initial.name||''); setDescription(initial.description||'');
    }
  }, [initial]);

  const submit = (e) => {
    e.preventDefault();
    onSubmit({ name, description });
    if (!initial) { setName(''); setDescription(''); }
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
      <input placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
      <button type="submit">{initial ? 'Update' : 'Add'}</button>
    </form>
  );
};

export default CategoryForm;
