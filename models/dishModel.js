import mongoose from "mongoose";

const dishSchema = new mongoose.Schema(
  {
    dishName: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);
export default mongoose.model("Dish", dishSchema);
