import express from 'express';
import { Restaurant } from '../models/Restaurant.js';

const router = express.Router();

// Get all restaurants
router.get('/', async (req, res) => {
  try {
    const restaurants = await Restaurant.find().sort({ createdAt: -1 });
    res.json({ success: true, data: restaurants });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get restaurant by slug or ID
router.get('/:identifier', async (req, res) => {
  try {
    const { identifier } = req.params;
    const restaurant = await Restaurant.findOne({
      $or: [{ slug: identifier }, { id: identifier }],
    });
    if (!restaurant) {
      return res.status(404).json({ success: false, message: 'Restaurant not found' });
    }
    res.json({ success: true, data: restaurant });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update restaurant profile
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Restaurant.findOneAndUpdate(
      { id },
      { $set: req.body },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Restaurant not found' });
    }
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
