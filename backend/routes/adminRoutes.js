import { Router } from "express";
import {
  getDashboard,
  manageCustomers,
  manageOrders,
  manageDelivery,
  analytics
} from "../controllers/adminController.js";
import { ensureAuthenticated } from "../middleware/auth.js";
import { allowRoles } from "../middleware/roleCheck.js";

const router = Router();

router.use(ensureAuthenticated, allowRoles("admin"));
router.get("/dashboard", getDashboard);
router.get("/customers", manageCustomers);
router.get("/orders", manageOrders);
router.get("/delivery", manageDelivery);
router.get("/analytics", analytics);

export default router;

