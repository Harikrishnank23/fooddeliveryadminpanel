import User from '../models/user.js';
import Product from '../models/product.js';
import Order from '../models/order.js';

const summary = async (req, res) => {
  const [usersCount, productsCount, ordersAgg] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.aggregate([
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: '$totalAmount' }
        }
      }
    ])
  ]);

  const totals = ordersAgg[0] || { totalOrders: 0, totalRevenue: 0 };

  res.json({
    totalUsers: usersCount,
    totalProducts: productsCount,
    totalOrders: totals.totalOrders,
    totalRevenue: totals.totalRevenue
  });
};

export default {
  summary
};
