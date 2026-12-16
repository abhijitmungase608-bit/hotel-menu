import mongoose from 'mongoose';

const AddOnOptionSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, default: 0 },
});

const AddOnGroupSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  required: { type: Boolean, default: false },
  maxSelect: { type: Number },
  options: [AddOnOptionSchema],
});

const MenuItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    restaurantId: { type: String, required: true, index: true },
    categoryId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    discountPrice: { type: Number },
    vegType: { type: String, enum: ['veg', 'non-veg', 'egg', 'vegan'], default: 'veg' },
    spicyLevel: { type: Number, min: 0, max: 3, default: 0 },
    isAvailable: { type: Boolean, default: true },
    isPopular: { type: Boolean, default: false },
    isChefSpecial: { type: Boolean, default: false },
    image: { type: String, default: '' },
    rating: { type: Number, default: 4.8 },
    reviewsCount: { type: Number, default: 20 },
    preparationTimeMinutes: { type: Number, default: 15 },
    addOnGroups: [AddOnGroupSchema],
  },
  { timestamps: true }
);

export const MenuItem = mongoose.model('MenuItem', MenuItemSchema);
