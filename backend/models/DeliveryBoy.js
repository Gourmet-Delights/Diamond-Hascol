import mongoose from "mongoose";

const DeliveryBoySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    vehicleNumber: { type: String },
    activeStatus: { type: Boolean, default: true }
  },
  { collection: "deliveryboys" }
);

export default mongoose.model("DeliveryBoy", DeliveryBoySchema);

