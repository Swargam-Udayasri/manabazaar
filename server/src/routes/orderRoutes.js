import { Router } from "express";
import { createOrder, getOrders, trackOrder } from "../controllers/orderController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.get("/", protect, getOrders);
router.post("/", protect, createOrder);
router.get("/:orderId/track", protect, trackOrder);

export default router;
