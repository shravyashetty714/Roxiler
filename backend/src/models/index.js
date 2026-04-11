const sequelize = require('../config/database');
const User = require('./User');
const Store = require('./Store');
const Rating = require('./Rating');

// Associations
User.hasOne(Store, { foreignKey: 'ownerId', as: 'managedStore' });
Store.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });

User.hasMany(Rating, { foreignKey: 'userId', as: 'ratings' });
Rating.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Store.hasMany(Rating, { foreignKey: 'storeId', as: 'ratings' });
Rating.belongsTo(Store, { foreignKey: 'storeId', as: 'store' });

const initDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected...');
    // In production, use migrations. For this assignment, sync is fine.
    await sequelize.sync({ alter: true });
    console.log('Models synchronized...');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

module.exports = {
  sequelize,
  User,
  Store,
  Rating,
  initDB,
};
