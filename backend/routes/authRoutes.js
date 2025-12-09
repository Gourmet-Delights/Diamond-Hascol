import { Router } from "express";
import passport from "passport";
import { signup, login, logout, currentUser } from "../controllers/authController.js";
import { ensureGuest } from "../middleware/auth.js";

const router = Router();

router.post("/signup", ensureGuest, signup);
router.post("/login", ensureGuest, passport.authenticate("local"), login);
router.post("/logout", logout);
router.get("/me", currentUser);

export default router;

