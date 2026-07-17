require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');

const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Review = require('../models/Review');
const Coupon = require('../models/Coupon');
const Cart = require('../models/Cart');
const Wishlist = require('../models/Wishlist');
const Order = require('../models/Order');
const InventoryLog = require('../models/InventoryLog');

const categoriesData = require('./categories');
const productsData = require('./products');

const sampleReviewTexts = [
  { title: 'Exceeded expectations', comment: 'This has been fantastic so far — build quality is great and it does exactly what I needed.' },
  { title: 'Great value', comment: 'For the price, I really cannot complain. Works well and arrived quickly.' },
  { title: 'Would buy again', comment: 'Solid purchase. A few minor quirks but overall very happy with it.' },
  { title: 'Good but not perfect', comment: 'Does the job well, though I wish a couple of small things were different.' },
  { title: 'Highly recommend', comment: 'Been using this daily for a few weeks now and it has held up really well.' }
];

const customerNames = [
  'Amara Nkeng', 'Jason Lee', 'Priya Sharma', 'Liam Osei', 'Sofia Rossi',
  'Chidi Okafor', 'Grace Kim', 'Daniel Mensah', 'Elena Petrova', 'Marcus Johnson'
];

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await Promise.all([
      User.deleteMany(),
      Category.deleteMany(),
      Product.deleteMany(),
      Review.deleteMany(),
      Coupon.deleteMany(),
      Cart.deleteMany(),
      Wishlist.deleteMany(),
      Order.deleteMany(),
      InventoryLog.deleteMany()
    ]);

    // ---------- USERS ----------
    console.log('Creating users...');
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@shopnest.com',
      password: 'Admin@12345',
      role: 'admin',
      isEmailVerified: true
    });

    const customers = [];
    for (let i = 0; i < customerNames.length; i++) {
      const email = `${customerNames[i].toLowerCase().replace(/\s+/g, '.')}@example.com`;
      const customer = await User.create({
        name: customerNames[i],
        email,
        password: 'Customer@123',
        role: 'customer',
        isEmailVerified: true,
        addresses: [
          {
            label: 'Home',
            fullName: customerNames[i],
            phone: `+237 6${Math.floor(10000000 + Math.random() * 89999999)}`,
            street: `${Math.floor(1 + Math.random() * 200)} Main Street`,
            city: 'Bamenda',
            state: 'North-West',
            postalCode: '00237',
            country: 'Cameroon',
            isDefault: true
          }
        ]
      });
      customers.push(customer);
      await Cart.create({ user: customer._id, items: [] });
      await Wishlist.create({ user: customer._id, products: [] });
    }
    await Cart.create({ user: admin._id, items: [] });
    await Wishlist.create({ user: admin._id, products: [] });

    // ---------- CATEGORIES ----------
    console.log('Creating categories...');
    const createdCategories = [];
    for (const c of categoriesData) {
      createdCategories.push(await Category.create(c));
    }
    const categoryMap = {};
    createdCategories.forEach((cat) => {
      categoryMap[cat.name] = cat._id;
    });

    // ---------- PRODUCTS ----------
    console.log('Creating products...');
    const createdProducts = [];
    for (const p of productsData) {
      const { categoryName, ...productFields } = p;
      const category = categoryMap[categoryName];
      if (!category) {
        console.warn(`Category not found for product: ${p.name} (${categoryName})`);
        continue;
      }
      const product = await Product.create({ ...productFields, category });
      createdProducts.push(product);

      await InventoryLog.create({
        product: product._id,
        changeType: 'restock',
        quantityChange: product.stock,
        previousStock: 0,
        newStock: product.stock,
        note: 'Initial seed stock'
      });
    }

    // ---------- REVIEWS ----------
    console.log('Creating reviews...');
    for (const product of createdProducts) {
      const numReviews = 2 + Math.floor(Math.random() * 4); // 2-5 reviews per product
      const reviewers = [...customers].sort(() => 0.5 - Math.random()).slice(0, numReviews);
      let totalRating = 0;

      for (const reviewer of reviewers) {
        const rating = 3 + Math.floor(Math.random() * 3); // 3-5 stars
        const template = sampleReviewTexts[Math.floor(Math.random() * sampleReviewTexts.length)];
        await Review.create({
          product: product._id,
          user: reviewer._id,
          name: reviewer.name,
          rating,
          title: template.title,
          comment: template.comment,
          verifiedPurchase: Math.random() > 0.3
        });
        totalRating += rating;
      }

      product.numReviews = reviewers.length;
      product.rating = Math.round((totalRating / reviewers.length) * 10) / 10;
      await product.save();
    }

    // ---------- COUPONS ----------
    console.log('Creating coupons...');
    await Coupon.insertMany([
      {
        code: 'WELCOME10',
        description: 'Get 10% off your first order',
        discountType: 'percentage',
        discountValue: 10,
        minPurchase: 0,
        maxDiscount: 50,
        usageLimit: 1000,
        expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)
      },
      {
        code: 'SAVE20',
        description: '20% off orders over $100',
        discountType: 'percentage',
        discountValue: 20,
        minPurchase: 100,
        maxDiscount: 100,
        usageLimit: 500,
        expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000)
      },
      {
        code: 'FLAT15',
        description: '$15 off orders over $75',
        discountType: 'fixed',
        discountValue: 15,
        minPurchase: 75,
        usageLimit: null,
        expiresAt: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000)
      }
    ]);

    // ---------- SAMPLE ORDERS (for dashboard analytics to have data) ----------
    console.log('Creating sample orders...');
    const statuses = ['delivered', 'shipped', 'processing', 'paid', 'pending'];
    for (let i = 0; i < 25; i++) {
      const customer = customers[Math.floor(Math.random() * customers.length)];
      const numItems = 1 + Math.floor(Math.random() * 3);
      const orderProducts = [...createdProducts].sort(() => 0.5 - Math.random()).slice(0, numItems);

      const items = orderProducts.map((p) => {
        const quantity = 1 + Math.floor(Math.random() * 2);
        return {
          product: p._id,
          name: p.name,
          image: p.images[0],
          price: p.price,
          quantity
        };
      });

      const itemsPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const shippingPrice = itemsPrice >= 100 ? 0 : 7.99;
      const taxPrice = Math.round(itemsPrice * 0.075 * 100) / 100;
      const totalPrice = Math.round((itemsPrice + shippingPrice + taxPrice) * 100) / 100;
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const daysAgo = Math.floor(Math.random() * 180);
      const createdAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

      await Order.create({
        orderNumber: `ORD-${Date.now().toString().slice(-8)}-${1000 + i}`,
        user: customer._id,
        items,
        shippingAddress: customer.addresses[0],
        billingAddress: customer.addresses[0],
        paymentMethod: ['card', 'mobile_money', 'cash_on_delivery'][Math.floor(Math.random() * 3)],
        itemsPrice,
        shippingPrice,
        taxPrice,
        discountAmount: 0,
        totalPrice,
        isPaid: status !== 'pending',
        paidAt: status !== 'pending' ? createdAt : undefined,
        status,
        statusHistory: [{ status, changedAt: createdAt, note: 'Seed order' }],
        deliveredAt: status === 'delivered' ? createdAt : undefined,
        createdAt,
        updatedAt: createdAt
      });
    }

    console.log('\n✅ Seed complete!');
    console.log(`   ${customers.length + 1} users (1 admin + ${customers.length} customers)`);
    console.log(`   ${createdCategories.length} categories`);
    console.log(`   ${createdProducts.length} products`);
    console.log(`   3 coupons`);
    console.log(`   25 sample orders\n`);
    console.log('Admin login: admin@shopnest.com / Admin@12345');
    console.log('Customer login: amara.nkeng@example.com / Customer@123\n');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

const destroyDatabase = async () => {
  try {
    await connectDB();
    await Promise.all([
      User.deleteMany(),
      Category.deleteMany(),
      Product.deleteMany(),
      Review.deleteMany(),
      Coupon.deleteMany(),
      Cart.deleteMany(),
      Wishlist.deleteMany(),
      Order.deleteMany(),
      InventoryLog.deleteMany()
    ]);
    console.log('All data destroyed');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

if (process.argv.includes('-d')) {
  destroyDatabase();
} else {
  seedDatabase();
}
