import express from "express";
import session from "express-session";
import cors from "cors";
import morgan from "morgan";
import passport from "passport";
import "./config/passport.js";
import sessionConfig from "./config/session.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import deliveryRoutes from "./routes/deliveryRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();

// Middleware stack
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(morgan("dev"));
app.use(session(sessionConfig));
app.use(passport.initialize());
app.use(passport.session());

// Route mounting (handlers are stubs; replace with real logic later)
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);
app.use("/api/delivery", deliveryRoutes);
app.use("/api/orders", orderRoutes);

// Health check
app.get("/health", (_req, res) => res.json({ status: "ok", service: "diamond-api" }));

// Fallback handler
app.use((_req, res) => res.status(404).json({ message: "Route not implemented yet" }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`DIAMOND API scaffold running on http://localhost:${PORT}`);
});

