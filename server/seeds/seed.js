import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Restaurant } from '../models/Restaurant.js';
import { User } from '../models/User.js';
import { Category } from '../models/Category.js';
import { MenuItem } from '../models/MenuItem.js';
import { Table } from '../models/Table.js';
import { Coupon } from '../models/Coupon.js';

dotenv.config();

const seedData = async () => {
  const isConnected = await connectDB();
  if (!isConnected) {
    console.error('❌ Could not connect to MongoDB. Seed aborted.');
    process.exit(1);
  }

  console.log('🌱 Starting MongoDB Data Seeding for Hotel Menu...');

  // 1. Clear existing collections
  await Promise.all([
    Restaurant.deleteMany({}),
    User.deleteMany({}),
    Category.deleteMany({}),
    MenuItem.deleteMany({}),
    Table.deleteMany({}),
    Coupon.deleteMany({}),
  ]);

  // 2. Insert Restaurant
  const restaurant = await Restaurant.create({
    id: 'rest-1',
    slug: 'hotel-menu',
    name: 'Hotel Menu',
    tagline: 'Authentic Taste • Pure Dining Experience',
    description: 'Serving delicious tandoori starters, rich curries, hand-rolled breads, aromatic biryanis, and traditional desserts prepared with fresh spices.',
    cuisineTypes: ['North Indian', 'Tandoor', 'Mughlai', 'Chinese'],
    address: 'Station Road, Near City Center, Pune, MH 411001',
    phone: '+91 98765 43210',
    whatsappNumber: '919876543210',
    upiId: 'hotelmenu@upi',
    openingTime: '11:00 AM',
    closingTime: '11:30 PM',
    isOpen: true,
    currency: '₹',
    rating: 4.8,
    totalReviews: 1420,
    branding: {
      theme: 'amber',
      primaryColor: '#f97316',
      fontFamily: 'Plus Jakarta Sans',
      logo: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200&auto=format&fit=crop&q=80',
      coverImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80',
      showCoverPhoto: true,
      compactMenu: false,
    },
    subscriptionPlan: 'FREE_TRIAL',
    subscriptionDetails: {
      planName: '15-Day Free Trial',
      isTrial: true,
      trialDaysTotal: 15,
      trialDaysRemaining: 15,
      trialStartDate: new Date().toISOString(),
      trialEndDate: new Date(Date.now() + 15 * 86400000).toISOString(),
      isExpired: false,
      expiresAt: new Date(Date.now() + 15 * 86400000).toISOString(),
      paymentUpiId: '8010947110@ybl',
    },
  });

  // 3. Insert Users
  await User.insertMany([
    {
      id: 'usr-1',
      name: 'Abhijit Mungase',
      email: 'owner@hotelmenu.com',
      password: '123456',
      role: 'OWNER',
      restaurantId: 'rest-1',
      phone: '+91 98765 43210',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      authProvider: 'password',
    },
    {
      id: 'usr-2',
      name: 'Admin',
      email: 'admin@menu.io',
      password: 'admin',
      role: 'ADMIN',
      authProvider: 'password',
    },
  ]);

  // 4. Insert Categories
  const categories = await Category.insertMany([
    { id: 'cat-starters', restaurantId: 'rest-1', name: 'Starters', icon: '🍢', order: 1 },
    { id: 'cat-main', restaurantId: 'rest-1', name: 'Main Course', icon: '🍛', order: 2 },
    { id: 'cat-breads', restaurantId: 'rest-1', name: 'Breads & Roti', icon: '🫓', order: 3 },
    { id: 'cat-rice', restaurantId: 'rest-1', name: 'Biryani & Rice', icon: '🍚', order: 4 },
    { id: 'cat-drinks', restaurantId: 'rest-1', name: 'Drinks & Beverages', icon: '🥤', order: 5 },
    { id: 'cat-desserts', restaurantId: 'rest-1', name: 'Desserts', icon: '🍰', order: 6 },
  ]);

  // 5. Insert Menu Items
  await MenuItem.insertMany([
    {
      id: 'item-1',
      restaurantId: 'rest-1',
      categoryId: 'cat-starters',
      name: 'Tandoori Paneer Tikka',
      description: 'Fresh cottage cheese cubes marinated in spiced yogurt with bell peppers and roasted in clay tandoor.',
      price: 240,
      discountPrice: 220,
      vegType: 'veg',
      spicyLevel: 1,
      isAvailable: true,
      isPopular: true,
      isChefSpecial: true,
      image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&auto=format&fit=crop&q=80',
      rating: 4.8,
      reviewsCount: 380,
      preparationTimeMinutes: 15,
    },
    {
      id: 'item-2',
      restaurantId: 'rest-1',
      categoryId: 'cat-main',
      name: 'Butter Chicken Special',
      description: 'Succulent boneless chicken pieces simmered in silky smooth tomato, butter, and cashew cream gravy.',
      price: 310,
      discountPrice: 280,
      vegType: 'non-veg',
      spicyLevel: 1,
      isAvailable: true,
      isPopular: true,
      isChefSpecial: true,
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&auto=format&fit=crop&q=80',
      rating: 4.9,
      reviewsCount: 520,
      preparationTimeMinutes: 18,
    },
    {
      id: 'item-3',
      restaurantId: 'rest-1',
      categoryId: 'cat-main',
      name: 'Dal Makhani Royal',
      description: 'Slow-cooked whole black lentils simmered overnight with tomatoes, butter, and country cream.',
      price: 210,
      discountPrice: 190,
      vegType: 'veg',
      spicyLevel: 0,
      isAvailable: true,
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&auto=format&fit=crop&q=80',
      rating: 4.7,
      reviewsCount: 290,
      preparationTimeMinutes: 12,
    },
    {
      id: 'item-4',
      restaurantId: 'rest-1',
      categoryId: 'cat-breads',
      name: 'Butter Garlic Naan',
      description: 'Soft tandoor flatbread brushed with country butter and roasted minced garlic.',
      price: 60,
      vegType: 'veg',
      spicyLevel: 0,
      isAvailable: true,
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80',
      rating: 4.8,
      reviewsCount: 410,
      preparationTimeMinutes: 8,
    },
    {
      id: 'item-5',
      restaurantId: 'rest-1',
      categoryId: 'cat-rice',
      name: 'Dum Hyderabadi Chicken Biryani',
      description: 'Fragrant basmati rice layered with spiced marinated chicken, saffron, and caramelised onions, cooked on dum.',
      price: 290,
      discountPrice: 260,
      vegType: 'non-veg',
      spicyLevel: 2,
      isAvailable: true,
      isPopular: true,
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=80',
      rating: 4.9,
      reviewsCount: 680,
      preparationTimeMinutes: 20,
    },
    {
      id: 'item-6',
      restaurantId: 'rest-1',
      categoryId: 'cat-desserts',
      name: 'Gulab Jamun with Ice Cream',
      description: 'Warm golden khoya dumplings served with a rich scoop of classic vanilla ice cream.',
      price: 110,
      vegType: 'veg',
      spicyLevel: 0,
      isAvailable: true,
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80',
      rating: 4.9,
      reviewsCount: 340,
      preparationTimeMinutes: 5,
    },
  ]);

  // 6. Insert Tables 1-8
  const tables = Array.from({ length: 8 }, (_, i) => ({
    id: `tbl-${i + 1}`,
    restaurantId: 'rest-1',
    tableNumber: String(i + 1),
    capacity: i < 4 ? 4 : 6,
    area: i < 4 ? 'Main Hall' : 'VIP Lounge',
    status: 'available',
  }));
  await Table.insertMany(tables);

  // 7. Insert Coupons
  await Coupon.create({
    id: 'cpn-1',
    restaurantId: 'rest-1',
    code: 'WELCOME50',
    description: '50% off on your first dine-in order',
    discountType: 'PERCENT',
    discountValue: 50,
    minOrderValue: 200,
    maxDiscount: 100,
    isActive: true,
    expiryDate: new Date(Date.now() + 60 * 86400000).toISOString(),
  });

  console.log('✅ MongoDB Seeding completed successfully!');
  process.exit(0);
};

seedData();
