const { User, Store, Rating } = require('../models');
const sequelize = require('../config/database');

exports.getStoreStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const store = await Store.findOne({ where: { ownerId: userId } });

    if (!store) {
      return res.status(404).json({ status: 'fail', message: 'No store found for this owner' });
    }

    const ratingsCount = await Rating.count({ where: { storeId: store.id } });
    const avgRatingData = await Rating.findOne({
      where: { storeId: store.id },
      attributes: [[sequelize.fn('AVG', sequelize.col('rating')), 'avgRating']],
      raw: true,
    });

    const raters = await Rating.findAll({
      where: { storeId: store.id },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['name', 'email', 'address'],
        }
      ],
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json({
      status: 'success',
      data: {
        store,
        avgRating: avgRatingData ? avgRatingData.avgRating : 0,
        totalRatings: ratingsCount,
        raters,
      },
    });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};
