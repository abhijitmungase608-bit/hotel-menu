import mongoose from 'mongoose';

const TableSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    restaurantId: { type: String, required: true, index: true },
    tableNumber: { type: String, required: true },
    capacity: { type: Number, default: 4 },
    area: { type: String, default: 'Main Hall' },
    status: { type: String, enum: ['available', 'occupied', 'reserved'], default: 'available' },
    qrCodeUrl: { type: String },
  },
  { timestamps: true }
);

export const Table = mongoose.model('Table', TableSchema);
