import mongoose from 'mongoose';

const CouponSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    restaurantId: { type: String, required: true, index: true },
    code: { type: String, required: true, uppercase: true },
    description: { type: String, default: '' },
    discountType: { type: String, enum: ['PERCENT', 'FLAT'], default: 'PERCENT' },
    discountValue: { type: Number, required: true },
    minOrderValue: { type: Number, default: 0 },
    maxDiscount: { type: Number },
    isActive: { type: Boolean, default: true },
    expiryDate: { type: String },
  },
  { timestamps: true }
);

export const Coupon = mongoose.model('Coupon', CouponSchema);
