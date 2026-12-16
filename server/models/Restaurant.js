import mongoose from 'mongoose';

const RestaurantSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    tagline: { type: String, default: 'Authentic Taste • Pure Dining Experience' },
    description: { type: String, default: '' },
    cuisineTypes: [{ type: String }],
    address: { type: String, default: '' },
    phone: { type: String, default: '' },
    whatsappNumber: { type: String, default: '' },
    upiId: { type: String, default: 'hotelmenu@upi' },
    openingTime: { type: String, default: '10:00 AM' },
    closingTime: { type: String, default: '11:00 PM' },
    isOpen: { type: Boolean, default: true },
    currency: { type: String, default: '₹' },
    rating: { type: Number, default: 4.8 },
    totalReviews: { type: Number, default: 100 },
    branding: {
      theme: { type: String, default: 'amber' },
      primaryColor: { type: String, default: '#f97316' },
      fontFamily: { type: String, default: 'Plus Jakarta Sans' },
      logo: { type: String, default: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200&auto=format&fit=crop&q=80' },
      coverImage: { type: String, default: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80' },
      showCoverPhoto: { type: Boolean, default: true },
      compactMenu: { type: Boolean, default: false },
    },
    subscriptionPlan: { type: String, default: 'FREE_TRIAL' },
    subscriptionDetails: {
      planName: { type: String, default: '15-Day Free Trial' },
      isTrial: { type: Boolean, default: true },
      trialDaysTotal: { type: Number, default: 15 },
      trialDaysRemaining: { type: Number, default: 15 },
      trialStartDate: { type: String },
      trialEndDate: { type: String },
      isExpired: { type: Boolean, default: false },
      expiresAt: { type: String },
      paymentUpiId: { type: String, default: '8010947110@ybl' },
    },
    foodClassification: { type: String, default: 'VEG_AND_NONVEG' },
    fssaiNumber: { type: String, default: '' },
    gstRatePercent: { type: Number, default: 5 },
    googleMapsUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

export const Restaurant = mongoose.model('Restaurant', RestaurantSchema);
