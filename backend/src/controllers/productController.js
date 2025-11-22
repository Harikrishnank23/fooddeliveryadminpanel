import Product from '../models/product.js';

const list = async (req, res) => {
  const products = await Product.find().populate('categoryId').sort({ createdAt: -1 });
  res.json(products);
};

const create = async (req, res) => {
  const { name, categoryId, price, status } = req.body;
  const product = new Product({ name, categoryId, price, status });
  await product.save();
  res.status(201).json(product);
}; 

const update = async (req, res) => {
  const { id } = req.params;
  const product = await Product.findByIdAndUpdate(id, req.body, { new: true });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

const remove = async (req, res) => {
  const { id } = req.params;
  const product = await Product.findByIdAndDelete(id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Deleted' });
};

export default {
  list,
  create,
  update,
  remove
};