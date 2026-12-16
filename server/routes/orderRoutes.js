import express from 'express';
import { Order } from '../models/Order.js';

const router = express.Router();

// Get orders for restaurant
router.get('/:restaurantId', async (req, res) => {
  try {
    const { restaurantId } = req.params;
    const orders = await Order.find({ restaurantId }).sort({ createdAt: -1 }).limit(100);
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Place new order
router.post('/', async (req, res) => {
  try {
    const orderData = req.body;
    const orderNum = orderData.orderNumber || `#${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = await Order.create({
      ...orderData,
      id: orderData.id || `ord-${Date.now()}`,
      orderNumber: orderNum,
      status: 'NEW',
    });
    res.status(201).json({ success: true, data: newOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update order status
router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updated = await Order.findOneAndUpdate(
      { id },
      { $set: { status, updatedAt: new Date().toISOString() } },
      { new: true }
    );
    if (!updated) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
