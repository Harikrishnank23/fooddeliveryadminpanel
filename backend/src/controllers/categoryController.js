import Category from '../models/category.js';

const list = async (req, res) => {
  const categories = await Category.find().sort({ createdAt: -1 });
  res.json(categories);
};

const create = async (req, res) => {
  const { name, description } = req.body;
  const category = new Category({ name, description });
  await category.save();
  res.status(201).json(category);
};

const update = async (req, res) => {
  const { id } = req.params;
  console.log(id)
  const category = await Category.findByIdAndUpdate(id, req.body, { new: true });
  if (!category) return res.status(404).json({ message: 'Category not found' });
  res.json(category);
};

const remove = async (req, res) => {
  const { id } = req.params;
  const category = await Category.findByIdAndDelete(id);
  if (!category) return res.status(404).json({ message: 'Category not found' });
  res.json({ message: 'Deleted' });
};

export default {
  list,
  create,
  update,
  remove
};
