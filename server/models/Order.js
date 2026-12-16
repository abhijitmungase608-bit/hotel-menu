import mongoose from 'mongoose';

const OrderItemSchema = new mongoose.Schema({
  cartItemId: { type: String },
  menuItem: { type: Object, required: true },
  quantity: { type: Number, required: true, default: 1 },
  selectedAddOns: { type: Array, default: [] },
  specialInstructions: { type: String, default: '' },
  unitPrice: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
});

const OrderSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    orderNumber: { type: String, required: true },
    restaurantId: { type: String, required: true, index: true },
    tableNumber: { type: String, required: true },
    customerName: { type: String, required: true },
    customerPhone: { type: String, default: '' },
    items: [OrderItemSchema],
    subtotal: { type: Number, required: true },
    discountAmount: { type: Number, default: 0 },
    couponCode: { type: String },
    taxAmount: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ['NEW', 'PREPARING', 'SERVED', 'COMPLETED', 'CANCELLED'],
      default: 'NEW',
      index: true,
    },
    orderType: { type: String, enum: ['DINE_IN', 'TAKEAWAY'], default: 'DINE_IN' },
    paymentStatus: {
      type: String,
      enum: ['UNPAID', 'PAID', 'PAID_VIA_UPI'],
      default: 'UNPAID',
    },
    paymentMethod: { type: String, enum: ['CASH', 'UPI_QR', 'CARD'], default: 'CASH' },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

export const Order = mongoose.model('Order', OrderSchema);
