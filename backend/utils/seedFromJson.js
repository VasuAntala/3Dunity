// backend/utils/seedFromJson.js
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Category = require('../models/Category');
const Product = require('../models/Product');

async function seedFromJson() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('❌ MONGODB_URI is not set in backend/.env');
    process.exit(1);
  }

  const dataPath = path.resolve(__dirname, '../data/products.json');
  const raw = fs.readFileSync(dataPath, 'utf-8');
  const { categories, products } = JSON.parse(raw);

  await mongoose.connect(uri);
  console.log(`✅ Connected to MongoDB: ${mongoose.connection.host}`);

  const categoryIdBySlug = {};
  for (const cat of categories) {
    const doc = await Category.findOneAndUpdate(
      { slug: cat.slug },
      { $set: cat },
      { upsert: true, new: true, runValidators: true }
    );
    categoryIdBySlug[cat.slug] = doc._id;
    console.log(`📁 Category ready: ${doc.name} (${doc.slug})`);
  }

  let upserted = 0;
  for (const item of products) {
    const { categorySlug, productId, ...productFields } = item;
    const categoryId = categoryIdBySlug[categorySlug];
    if (!categoryId) {
      console.warn(`⚠️ Skipping "${item.name}": unknown categorySlug "${categorySlug}"`);
      continue;
    }

    await Product.findOneAndUpdate(
      { slug: item.slug },
      {
        $set: {
          ...productFields,
          category: categoryId,
        },
      },
      { upsert: true, new: true, runValidators: true }
    );
    upserted += 1;
    console.log(`📦 Product saved: ${item.name} (₹${item.price})`);
  }

  console.log(`\n🎉 Done! Seeded ${Object.keys(categoryIdBySlug).length} categories and ${upserted} products.`);
  await mongoose.disconnect();
}

seedFromJson().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
