import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true, lowercase: true },
    password: { type: String },
    role: { type: String, enum: ['OWNER', 'ADMIN', 'STAFF'], default: 'OWNER' },
    restaurantId: { type: String, ref: 'Restaurant' },
    phone: { type: String, default: '' },
    avatar: { type: String, default: '' },
    authProvider: { type: String, enum: ['password', 'google', 'quick'], default: 'password' },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', UserSchema);
