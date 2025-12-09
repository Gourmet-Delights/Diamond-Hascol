import { Router } from "express";
import {
  listOrders,
  createOrder,
  updateOrder,
  assignDeliveryBoy,
  getInvoice
} from "../controllers/orderController.js";
import { ensureAuthenticated } from "../middleware/auth.js";
import { allowRoles } from "../middleware/roleCheck.js";

const router = Router();

router.use(ensureAuthenticated);
router.get("/", allowRoles("admin", "user"), listOrders);
router.post("/", allowRoles("admin", "user"), createOrder);
router.put("/:id", allowRoles("admin"), updateOrder);
router.post("/:id/assign", allowRoles("admin"), assignDeliveryBoy);
router.get("/:id/invoice", allowRoles("admin"), getInvoice);

export default router;

