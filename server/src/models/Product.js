import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop" },
    name: { type: String, required: true, index: true },
    category: String,
    price: { type: Number, required: true },
    mrp: Number,
    stock: { type: Number, default: 0 },
    unit: String,
    imageUrl: String,
    recommendationScore: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Product = mongoose.models.Product || mongoose.model("Product", productSchema);
