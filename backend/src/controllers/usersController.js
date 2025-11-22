import User from '../models/user.js';

 const list = async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users);
};

 const  create = async (req, res) => {
  const { name, email, mobile } = req.body;
  const user = new User({ name, email, mobile });
  await user.save();
  res.status(201).json(user);
};

 const update = async (req, res) => {
  const { id } = req.params;
  const { name, email, mobile } = req.body;

  const user = await User.findByIdAndUpdate(
    id,
    { name, email, mobile },
    { new: true }
  );

  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

 const remove = async (req, res) => {
  const { id } = req.params;

  const user = await User.findByIdAndDelete(id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  res.json({ message: 'Deleted' });
};

export default {
  list,
  create,
  update,
  remove
};