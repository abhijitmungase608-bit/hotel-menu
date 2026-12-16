import express from 'express';
import { Category } from '../models/Category.js';
import { MenuItem } from '../models/MenuItem.js';

const router = express.Router();

// Get all categories for a restaurant
router.get('/categories/:restaurantId', async (req, res) => {
  try {
    const { restaurantId } = req.params;
    const categories = await Category.find({ restaurantId }).sort({ order: 1 });
    res.json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create category
router.post('/categories', async (req, res) => {
  try {
    const { restaurantId, name, icon, order } = req.body;
    const newCat = await Category.create({
      id: `cat-${restaurantId}-${Date.now()}`,
      restaurantId,
      name,
      icon: icon || '🍽️',
      order: order || 1,
    });
    res.status(201).json({ success: true, data: newCat });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete category
router.delete('/categories/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Category.findOneAndDelete({ id });
    await MenuItem.deleteMany({ categoryId: id });
    res.json({ success: true, message: 'Category and its items deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all menu items for a restaurant
router.get('/items/:restaurantId', async (req, res) => {
  try {
    const { restaurantId } = req.params;
    const items = await MenuItem.find({ restaurantId }).sort({ createdAt: -1 });
    res.json({ success: true, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Add new menu item
router.post('/items', async (req, res) => {
  try {
    const itemData = req.body;
    const newItem = await MenuItem.create({
      ...itemData,
      id: itemData.id || `item-${itemData.restaurantId}-${Date.now()}`,
    });
    res.status(201).json({ success: true, data: newItem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update menu item
router.put('/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await MenuItem.findOneAndUpdate(
      { id },
      { $set: req.body },
      { new: true }
    );
    if (!updated) return res.status(404).json({ success: false, message: 'Item not found' });
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete menu item
router.delete('/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await MenuItem.findOneAndDelete({ id });
    res.json({ success: true, message: 'Item deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Toggle Item Availability (Sold out toggle)
router.patch('/items/:id/toggle-availability', async (req, res) => {
  try {
    const { id } = req.params;
    const item = await MenuItem.findOne({ id });
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    item.isAvailable = !item.isAvailable;
    await item.save();
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
