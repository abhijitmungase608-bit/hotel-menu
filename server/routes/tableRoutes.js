import express from 'express';
import { Table } from '../models/Table.js';

const router = express.Router();

// Get all tables for a restaurant
router.get('/:restaurantId', async (req, res) => {
  try {
    const { restaurantId } = req.params;
    const tables = await Table.find({ restaurantId }).sort({ tableNumber: 1 });
    res.json({ success: true, data: tables });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Add table
router.post('/', async (req, res) => {
  try {
    const { restaurantId, tableNumber, capacity, area } = req.body;
    const newTable = await Table.create({
      id: `tbl-${restaurantId}-${Date.now()}`,
      restaurantId,
      tableNumber: String(tableNumber),
      capacity: capacity || 4,
      area: area || 'Main Hall',
      status: 'available',
    });
    res.status(201).json({ success: true, data: newTable });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete table
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Table.findOneAndDelete({ id });
    res.json({ success: true, message: 'Table deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
