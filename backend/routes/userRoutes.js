import { Router } from "express";
import {
  getProfile,
  updateProfile,
  getOrders,
  bookOrder,
  trackOrder
} from "../controllers/userController.js";
import { ensureAuthenticated } from "../middleware/auth.js";
import { allowRoles } from "../middleware/roleCheck.js";

const router = Router();

router.use(ensureAuthenticated, allowRoles("user", "admin"));
router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.get("/orders", getOrders);
router.post("/orders", bookOrder);
router.get("/orders/:id/track", trackOrder);

export default router;

