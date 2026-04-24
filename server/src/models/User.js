import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    phone: { type: String, required: true, unique: true, index: true },
    role: {
      type: String,
      enum: ["customer", "shop_owner", "delivery_partner", "admin"],
      default: "customer"
    },
    preferredLanguage: { type: String, default: "en" },
    village: String,
    pincode: { type: String, index: true },
    loyaltyPoints: { type: Number, default: 0 },
    referralCode: String,
    verified: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model("User", userSchema);
