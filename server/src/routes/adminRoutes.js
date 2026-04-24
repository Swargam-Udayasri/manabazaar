import { Router } from "express";
import { getAdminSummary } from "../controllers/adminController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();

router.get("/summary", protect, authorize("admin"), getAdminSummary);

export default router;
