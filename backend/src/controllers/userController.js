const { Store, Rating } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/database');

exports.getStores = async (req, res) => {
  try {
    const { search, sortBy, sortOrder } = req.query;
    const filter = {};
    if (search) {
      filter[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { address: { [Op.like]: `%${search}%` } },
      ];
    }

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
          ],
          [
            sequelize.literal(`(
              SELECT rating
              FROM Ratings AS rating
              WHERE rating.storeId = Store.id AND rating.userId = '${req.user.id}'
              LIMIT 1
            )`),
            'userRating'
          ]
        ]
      }
    });

    res.status(200).json({ status: 'success', data: { stores } });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

exports.submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    const [ratingObj, created] = await Rating.findOrCreate({
      where: { userId, storeId },
      defaults: { rating },
    });

    if (!created) {
      ratingObj.rating = rating;
      await ratingObj.save();
    }

    res.status(200).json({ status: 'success', data: { rating: ratingObj } });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};
