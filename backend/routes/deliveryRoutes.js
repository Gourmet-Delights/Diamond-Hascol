import { Router } from "express";
import { getAssigned, updateStatus, markPayment } from "../controllers/deliveryController.js";
import { ensureAuthenticated } from "../middleware/auth.js";
import { allowRoles } from "../middleware/roleCheck.js";

const router = Router();

router.use(ensureAuthenticated, allowRoles("deliveryBoy", "admin"));
router.get("/assigned", getAssigned);
router.put("/status/:id", updateStatus);
router.post("/payments/:id", markPayment);

export default router;

