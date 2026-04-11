const { User, Store, Rating } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/database');

exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.status(200).json({
      status: 'success',
      data: {
        totalUsers,
        totalStores,
        totalRatings,
      },
    });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

exports.addUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    const user = await User.create({ name, email, password, address, role });
    res.status(201).json({ status: 'success', data: { user } });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

exports.addStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    const store = await Store.create({ name, email, address, ownerId });
    res.status(201).json({ status: 'success', data: { store } });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

exports.getAllStores = async (req, res) => {
  try {
    const { name, email, address, sortBy, sortOrder } = req.query;
    const filter = {};
    if (name) filter.name = { [Op.like]: `%${name}%` };
    if (email) filter.email = { [Op.like]: `%${email}%` };
    if (address) filter.address = { [Op.like]: `%${address}%` };

    const order = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['name', 'ASC']];

    const stores = await Store.findAll({
      where: filter,
      order,
      attributes: {
        include: [
          [
            sequelize.literal(`(
              SELECT AVG(rating)
              FROM Ratings AS rating
              WHERE rating.storeId = Store.id
            )`),
            'averageRating'
          ]
        ]
      }
    });

    res.status(200).json({ status: 'success', data: { stores } });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const { name, email, address, role, sortBy, sortOrder } = req.query;
    const filter = {};
    if (name) filter.name = { [Op.like]: `%${name}%` };
    if (email) filter.email = { [Op.like]: `%${email}%` };
    if (address) filter.address = { [Op.like]: `%${address}%` };
    if (role) filter.role = role;

    const order = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['name', 'ASC']];

    const users = await User.findAll({
      where: filter,
      order,
      include: [
        {
          model: Store,
          as: 'managedStore',
          attributes: ['id', 'name'],
          include: [
            {
              model: Rating,
              as: 'ratings',
              attributes: [[sequelize.fn('AVG', sequelize.col('rating')), 'avgRating']],
            }
          ]
        }
      ],
      group: ['User.id', 'managedStore.id']
    });

    // Flatten data for easier UI handling if needed, but keeping it structured is better
    res.status(200).json({ status: 'success', data: { users } });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};
