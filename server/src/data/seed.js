import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import { Announcement } from "../models/Announcement.js";
import { Category } from "../models/Category.js";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import { Review } from "../models/Review.js";
import { Shop } from "../models/Shop.js";
import { User } from "../models/User.js";
import {
  announcements,
  categories,
  orders,
  products,
  reviews,
  shops,
  users
} from "./mockData.js";

dotenv.config();

async function seed() {
  await connectDB(process.env.MONGODB_URI);

  await Promise.all([
    User.deleteMany({}),
    Shop.deleteMany({}),
    Product.deleteMany({}),
    Order.deleteMany({}),
    Review.deleteMany({}),
    Announcement.deleteMany({}),
    Category.deleteMany({})
  ]);

  await Category.insertMany(categories);
  await User.insertMany(users);
  await Shop.insertMany(shops);
  await Product.insertMany(products);
  await Order.insertMany(orders);
  await Review.insertMany(reviews);
  await Announcement.insertMany(announcements);

  console.log("Seed complete");
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
