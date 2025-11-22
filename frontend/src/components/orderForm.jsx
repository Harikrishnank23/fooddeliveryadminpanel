import React, { useState } from 'react';

const OrderForm = ({ users = [], products = [], onSubmit }) => {
  const [userId, setUserId] = useState('');
  const [lines, setLines] = useState([{ productId: '', quantity: 1 }]);

  const updateLine = (idx, field, value) => {
    const copy = [...lines];
    copy[idx][field] = value;
    setLines(copy);
  };

  const addLine = () => setLines([...lines, { productId: '', quantity: 1 }]);
  const removeLine = (i) => setLines(lines.filter((_, idx) => idx !== i));

  const calcTotal = () => {
    return lines.reduce((sum, line) => {
      const prod = products.find(p => p._id === line.productId);
      if (!prod) return sum;
      return sum + (prod.price * (Number(line.quantity) || 0));
    }, 0);
  };

  const submit = (e) => {
    e.preventDefault();
    const items = lines.filter(l => l.productId).map(l => ({ productId: l.productId, quantity: Number(l.quantity) }));
    if (!userId || !items.length) { alert('Select user and at least one product'); return; }
    onSubmit({ userId, items });
    setUserId('');
    setLines([{ productId: '', quantity: 1 }]);
  };

  return (
    <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:12 }}>

      {/* User selection in one line */}
      <div style={{ display:'flex', gap:12, flexWrap:'wrap', alignItems:'center' }}>
        <select value={userId} onChange={e => setUserId(e.target.value)} required style={{ flex:1, padding:'6px 8px' }}>
          <option value="">Select User</option>
          {users.map(u => <option key={u._id} value={u._id}>{u.name} ({u.email})</option>)}
        </select>
      </div>

      {/* Product lines */}
      {lines.map((l, idx) => (
        <div key={idx} style={{ display:'flex', gap:8, flexWrap:'wrap', alignItems:'center' }}>
          <select 
            value={l.productId} 
            onChange={e => updateLine(idx,'productId', e.target.value)} 
            required 
            style={{ flex:2, padding:'6px 8px' }}
          >
            <option value="">Select Product</option>
            {products.map(p => <option key={p._id} value={p._id}>{p.name} — ₹{p.price}</option>)}
          </select>

          <input 
            type="number" min="1" value={l.quantity} 
            onChange={e => updateLine(idx,'quantity', e.target.value)} 
            style={{ width:'80px', padding:'6px 8px' }}
          />

          <button type="button" onClick={() => removeLine(idx)} style={btnStyleRed}>Remove</button>
        </div>
      ))}

      {/* Add item button in same line */}
      <button type="button" onClick={addLine} style={btnStyle}>Add Item</button>

      {/* Total */}
      <div><strong>Total: ₹{calcTotal()}</strong></div>

      {/* Submit button */}
      <button type="submit" style={btnStyle}>Create Order</button>
    </form>
  );
};

const btnStyle = {
  padding:'6px 12px',
  border:'none',
  borderRadius:'6px',
  background:'#4CAF50',
  color:'#fff',
  cursor:'pointer'
};

const btnStyleRed = {
  ...btnStyle,
  background:'#f44336'
};

export default OrderForm;
