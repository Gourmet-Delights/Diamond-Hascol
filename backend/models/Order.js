import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    cylinderType: { type: String, enum: ["Small", "Medium", "Large"], required: true },
    unitPrice: { type: Number, required: true },
    quantity: { type: Number, required: true },
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ["COD", "Online"], required: true },
    paymentStatus: { type: String, enum: ["Pending", "Paid"], default: "Pending" },
    orderStatus: {
      type: String,
      enum: ["Placed", "Admin Reviewing", "Assigned", "Out for Delivery", "Delivered"],
      default: "Placed"
    },
    assignedDeliveryBoy: { type: mongoose.Schema.Types.ObjectId, ref: "DeliveryBoy" },
    deliveryDate: { type: Date },
    notes: { type: String }
  },
  { timestamps: true, collection: "orders" }
);

export default mongoose.model("Order", OrderSchema);

