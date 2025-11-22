import Order from '../models/order.js';
import Product from '../models/product.js';

const create = async (req, res) => {
  const { userId, items } = req.body;
  // items: [{ productId, quantity }]
  // we snapshot price to avoid price changes later
  if (!items || !items.length) return res.status(400).json({ message: 'No items provided' });

  const productIds = items.map(i => i.productId);
  const products = await Product.find({ _id: { $in: productIds } });

  // build items with price
  const itemsWithPrice = items.map(it => {
    const prod = products.find(p => p._id.toString() === it.productId);
    if (!prod) throw new Error(`Product ${it.productId} not found`);
    return {
      productId: prod._id,
      quantity: it.quantity,
      price: prod.price
    };
  });

  const totalAmount = itemsWithPrice.reduce((s, it) => s + (it.price * it.quantity), 0);

  const order = new Order({ userId, items: itemsWithPrice, totalAmount });
  await order.save();
  res.status(201).json(order);
};

const list = async (req, res) => {
  // optional list all orders with population
  const orders = await Order.find().populate('userId').populate('items.productId').sort({ createdAt: -1 });
  res.json(orders);
};

export default {
  create,
  list
};