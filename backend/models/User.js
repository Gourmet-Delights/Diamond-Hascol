import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    address: { type: String },
    role: { type: String, enum: ["admin", "user", "deliveryBoy"], default: "user" },
    createdAt: { type: Date, default: Date.now }
  },
  { collection: "users" }
);

export default mongoose.model("User", UserSchema);

