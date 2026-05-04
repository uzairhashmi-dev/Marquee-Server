import mongoose from "mongoose";

const decorationPackageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  type:{
    type: String,
    required: true,
    enum: ["Premium", "Standard", "Basic"],
    default: "Basic"
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
}, {
  timestamps: true
});

export default mongoose.model('DecorationPackage', decorationPackageSchema);