import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import bodyParser from 'body-parser';
import loggerMiddleware from './middleWares/logger.js';

import usersRoutes from './routes/users.js';
import categoriesRoutes from './routes/category.js';
import productsRoutes from './routes/product.js';
import ordersRoutes from './routes/orders.js';
import dashboardRoutes from './routes/dashboard.js';
import loggerRoutes from './routes/logger.js';

const app = express();
app.use(loggerMiddleware);
app.use('/api/logs', loggerRoutes);
app.use(morgan('dev'));
app.use(cors());
app.use(bodyParser.json());

// api routes
app.use('/api/users', usersRoutes);
app.use('/api/category', categoriesRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/dashboard', dashboardRoutes);

// basic health check
app.get('/', (req, res) => res.send({ ok: true, env: process.env.NODE_ENV || 'dev' }));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || 'Server error' });
});

export default app;
