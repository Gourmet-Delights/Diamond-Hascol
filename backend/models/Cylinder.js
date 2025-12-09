import mongoose from "mongoose";

const CylinderSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["Small", "Medium", "Large"], required: true, unique: true },
    basePrice: { type: Number, required: true }
  },
  { collection: "cylinders" }
);

export default mongoose.model("Cylinder", CylinderSchema);

