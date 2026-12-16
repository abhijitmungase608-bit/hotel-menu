import express from 'express';
import { User } from '../models/User.js';
import { Restaurant } from '../models/Restaurant.js';
import { Category } from '../models/Category.js';
import { MenuItem } from '../models/MenuItem.js';
import { Table } from '../models/Table.js';
import { Coupon } from '../models/Coupon.js';

const router = express.Router();

// Register a new restaurant + owner account
router.post('/register', async (req, res) => {
  try {
    const { restaurantName, ownerName, email, phone, password, cuisine, authProvider } = req.body;

    if (!restaurantName || !ownerName || !email) {
      return res.status(400).json({ success: false, message: 'Restaurant name, owner name, and email are required.' });
    }

    const cleanName = restaurantName.trim();
    const slugBase = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const uniqueSlug = `${slugBase || 'hotel'}-${Math.random().toString(36).substring(2, 6)}`;
    const newRestId = `rest-${Date.now()}`;

    // 1. Create Restaurant
    const restaurant = await Restaurant.create({
      id: newRestId,
      slug: uniqueSlug,
      name: cleanName,
      tagline: 'Authentic Taste • Fast Table Ordering',
      description: `Welcome to ${cleanName}! We serve fresh, hygienic, and delicious food.`,
      cuisineTypes: cuisine ? [cuisine, 'Fast Food', 'Beverages'] : ['North Indian', 'Tandoor', 'Chinese'],
      phone: phone || '+91 98765 43210',
      whatsappNumber: phone ? phone.replace(/\D/g, '') : '919876543210',
      upiId: `${slugBase || 'hotel'}@upi`,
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

    // 2. Create User
    const user = await User.create({
      id: `usr-${Date.now()}`,
      name: ownerName.trim(),
      email: email.trim().toLowerCase(),
      password: password || '123456',
      phone: phone || '',
      role: 'OWNER',
      restaurantId: newRestId,
      authProvider: authProvider || 'password',
    });

    // 3. Create Default Categories
    const categories = await Category.insertMany([
      { id: `cat-${newRestId}-1`, restaurantId: newRestId, name: 'Starters & Snacks', icon: '🍢', order: 1 },
      { id: `cat-${newRestId}-2`, restaurantId: newRestId, name: 'Main Course Specialties', icon: '🍛', order: 2 },
      { id: `cat-${newRestId}-3`, restaurantId: newRestId, name: 'Breads & Roti', icon: '🫓', order: 3 },
      { id: `cat-${newRestId}-4`, restaurantId: newRestId, name: 'Biryani & Rice', icon: '🍚', order: 4 },
      { id: `cat-${newRestId}-5`, restaurantId: newRestId, name: 'Beverages', icon: '🥤', order: 5 },
    ]);

    // 4. Create Default Menu Items
    await MenuItem.insertMany([
      {
        id: `item-${newRestId}-1`,
        restaurantId: newRestId,
        categoryId: categories[0].id,
        name: 'Tandoori Paneer Tikka',
        description: 'Fresh cottage cheese cubes marinated in spiced yogurt and roasted in tandoor.',
        price: 240,
        discountPrice: 220,
        vegType: 'veg',
        spicyLevel: 1,
        isAvailable: true,
        isPopular: true,
        image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&auto=format&fit=crop&q=80',
      },
      {
        id: `item-${newRestId}-2`,
        restaurantId: newRestId,
        categoryId: categories[1].id,
        name: 'Butter Chicken Special',
        description: 'Succulent boneless chicken pieces simmered in silky smooth tomato, butter, and cashew gravy.',
        price: 310,
        discountPrice: 280,
        vegType: 'non-veg',
        spicyLevel: 1,
        isAvailable: true,
        isPopular: true,
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&auto=format&fit=crop&q=80',
      },
      {
        id: `item-${newRestId}-3`,
        restaurantId: newRestId,
        categoryId: categories[1].id,
        name: 'Dal Makhani Royal',
        description: 'Slow-cooked whole black lentils simmered with tomatoes, butter, and fresh cream.',
        price: 210,
        discountPrice: 190,
        vegType: 'veg',
        spicyLevel: 0,
        isAvailable: true,
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&auto=format&fit=crop&q=80',
      },
      {
        id: `item-${newRestId}-4`,
        restaurantId: newRestId,
        categoryId: categories[2].id,
        name: 'Butter Garlic Naan',
        description: 'Handcrafted tandoor flatbread brushed with butter and minced roasted garlic.',
        price: 60,
        vegType: 'veg',
        isAvailable: true,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80',
      },
    ]);

    // 5. Create Default Tables 1-8
    const tablesData = Array.from({ length: 8 }, (_, i) => ({
      id: `tbl-${newRestId}-${i + 1}`,
      restaurantId: newRestId,
      tableNumber: String(i + 1),
      capacity: i < 4 ? 4 : 6,
      area: i < 4 ? 'Main Hall' : 'VIP Lounge',
      status: 'available',
    }));
    await Table.insertMany(tablesData);

    // 6. Create Default Coupon
    await Coupon.create({
      id: `cpn-${newRestId}-welcome`,
      restaurantId: newRestId,
      code: 'WELCOME50',
      description: '50% off on your first dine-in order',
      discountType: 'PERCENT',
      discountValue: 50,
      minOrderValue: 200,
      maxDiscount: 100,
      isActive: true,
      expiryDate: new Date(Date.now() + 60 * 86400000).toISOString(),
    });

    res.status(201).json({
      success: true,
      message: 'Restaurant registered successfully in MongoDB!',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        restaurantId: user.restaurantId,
        phone: user.phone,
        avatar: user.avatar,
      },
      restaurant,
    });
  } catch (error) {
    console.error('Registration Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const cleanEmail = (email || '').trim().toLowerCase();

    let user = await User.findOne({ email: cleanEmail });
    if (!user) {
      // Demo / fallback user check
      if (cleanEmail.includes('admin')) {
        return res.json({
          success: true,
          user: { id: 'usr-admin', name: 'Admin', email: cleanEmail, role: 'ADMIN' },
        });
      }
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const restaurant = await Restaurant.findOne({ id: user.restaurantId }) || await Restaurant.findOne();

    res.json({
      success: true,
      message: 'Logged in successfully',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        restaurantId: user.restaurantId,
        phone: user.phone,
        avatar: user.avatar,
      },
      restaurant,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Google Sign-In / Up
router.post('/google', async (req, res) => {
  try {
    const { name, email, avatar, restaurantName } = req.body;
    const cleanEmail = (email || '').trim().toLowerCase();

    let user = await User.findOne({ email: cleanEmail });
    let restaurant = null;

    if (!user) {
      // Create new restaurant if specified or link to primary
      if (restaurantName) {
        const cleanName = restaurantName.trim();
        const newRestId = `rest-${Date.now()}`;
        const slugBase = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        restaurant = await Restaurant.create({
          id: newRestId,
          slug: `${slugBase}-${Math.random().toString(36).substring(2, 6)}`,
          name: cleanName,
        });
        user = await User.create({
          id: `usr-g-${Date.now()}`,
          name: name || 'Google User',
          email: cleanEmail,
          avatar: avatar || '',
          role: 'OWNER',
          restaurantId: newRestId,
          authProvider: 'google',
        });
      } else {
        restaurant = await Restaurant.findOne() || await Restaurant.create({
          id: 'rest-1',
          slug: 'hotel-menu',
          name: 'Hotel Menu',
        });
        user = await User.create({
          id: `usr-g-${Date.now()}`,
          name: name || 'Google User',
          email: cleanEmail,
          avatar: avatar || '',
          role: 'OWNER',
          restaurantId: restaurant.id,
          authProvider: 'google',
        });
      }
    } else {
      restaurant = await Restaurant.findOne({ id: user.restaurantId });
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        restaurantId: user.restaurantId,
        avatar: user.avatar,
      },
      restaurant,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
