import mongoose from "mongoose";


const cateringPackageSchema = new mongoose.Schema({
  packageName: {
    type: String,
    required: true,
    trim: true
  },

  description: {
    type: String,
    required: true,
    trim: true
  },

  dishes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Dish' 
  }],

  pricePerHead: {
    type: Number,
    required: true,
    min: 0
  },

},
{
  timestamps: true
});



export default mongoose.model('CateringPackage', cateringPackageSchema);