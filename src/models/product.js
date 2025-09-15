import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  productCode: { type: String, required: true, unique: true },
  productName: { type: String, required: true },
  productPrice: { type: Number, required: true, min:1 },
  productDescription: { type: String, required: true },
  productImgSrc: { type: String, required: true },
  timestamp: { type: String },
  
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true 
  }
},
{
  collection: 'products'  
});

export const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

