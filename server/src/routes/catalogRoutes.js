import { Router } from "express";
import {
  getHomeFeed,
  getProductById,
  getShopById,
  getShops
} from "../controllers/catalogController.js";

const router = Router();

router.get("/home", getHomeFeed);
router.get("/shops", getShops);
router.get("/shops/:shopId", getShopById);
router.get("/products/:productId", getProductById);

export default router;
