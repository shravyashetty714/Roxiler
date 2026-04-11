const { User, Store, initDB } = require('./models');

const seed = async () => {
  await initDB();

  // Create Admin
  const admin = await User.create({
    name: 'System Administrator Account',
    email: 'admin@rolixer.com',
    password: 'Password@123',
    address: 'Main St, Rolixer HQ',
    role: 'Admin',
  });

  // Create a Store Owner
  const owner = await User.create({
    name: 'John Store Owner Doe',
    email: 'owner@coffee.com',
    password: 'Password@123',
    address: '123 Coffee Lane, Seattle',
    role: 'Owner',
  });

  // Create a Store
  await Store.create({
    name: 'The Premium Coffee House',
    email: 'contact@premiumcoffee.com',
    address: '123 Coffee Lane, Seattle',
    ownerId: owner.id,
  });

  // Create a Normal User
  await User.create({
    name: 'Alice Normal User Smith',
    email: 'alice@example.com',
    password: 'Password@123',
    address: '456 User St, NY',
    role: 'Normal',
  });

  console.log('Seeding completed!');
  process.exit();
};

seed();
