const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Order = require('../models/Order');

// @desc    Get all customers (admin)
// @route   GET /api/users
// @access  Private/Admin
const getUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search } = req.query;
  const query = { role: 'customer' };
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } }
    ];
  }

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.max(1, Number(limit));

  const [users, total] = await Promise.all([
    User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    User.countDocuments(query)
  ]);

  // Attach spend/order stats per customer
  const usersWithStats = await Promise.all(
    users.map(async (u) => {
      const orders = await Order.find({ user: u._id, isPaid: true });
      const totalSpent = orders.reduce((sum, o) => sum + o.totalPrice, 0);
      return { ...u.toObject(), orderCount: orders.length, totalSpent };
    })
  );

  res.json({ success: true, count: users.length, total, page: pageNum, pages: Math.ceil(total / limitNum), users: usersWithStats });
});

// @desc    Get single customer with order history
// @route   GET /api/users/:id
// @access  Private/Admin
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  const orders = await Order.find({ user: user._id }).sort({ createdAt: -1 });
  res.json({ success: true, user, orders });
});

// @desc    Update user account (activate/deactivate, change role)
// @route   PUT /api/users/:id
// @access  Private/Admin
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  const { active, role, name, phone } = req.body;
  if (active !== undefined) user.active = active;
  if (role) user.role = role;
  if (name) user.name = name;
  if (phone !== undefined) user.phone = phone;
  await user.save();
  res.json({ success: true, user });
});

module.exports = { getUsers, getUserById, updateUser };
