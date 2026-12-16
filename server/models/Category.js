import mongoose from 'mongoose';

const CategorySchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    restaurantId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    icon: { type: String, default: '🍽️' },
    order: { type: Number, default: 1 },
    itemCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Category = mongoose.model('Category', CategorySchema);
