require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const products = require('./products');

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');

    if (process.argv.includes('-d')) {
      await Product.deleteMany();
      console.log('All products destroyed.');
      process.exit(0);
    }

    await Product.deleteMany();
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products successfully.`);
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}

run();
