import React from 'react';
import Nav from './components/nav.jsx';
import Dashboard from './pages/dashboard.jsx';
import Users from './pages/users.jsx';
import Categories from './pages/category.jsx';
import Products from './pages/product.jsx';
import Orders from './pages/order.jsx';

const App = () => {
  const [route, setRoute] = React.useState('dashboard');

  return (
    <div>
      <Nav onNavigate={setRoute} />
      <main style={{ padding: 20 }}>
        {route === 'dashboard' && <Dashboard />}
        {route === 'users' && <Users />}
        {route === 'categories' && <Categories />}
        {route === 'products' && <Products />}
        {route === 'orders' && <Orders />}
      </main>
    </div>
  );
};

export default App;
