import mongoose from "mongoose";

const shopSchema = new mongoose.Schema(
  {
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: { type: String, required: true, index: true },
    category: { type: String, required: true, index: true },
    phone: String,
    village: String,
    pincode: { type: String, index: true },
    description: String,
    address: String,
    deliveryRadiusKm: { type: Number, default: 5 },
    rating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
    openNow: { type: Boolean, default: true },
    verified: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  { timestamps: true }
);

export const Shop = mongoose.models.Shop || mongoose.model("Shop", shopSchema);
