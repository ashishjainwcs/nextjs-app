import mongoose from 'mongoose'

const orderItemSchema = new mongoose.Schema({
  orderId: {type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  productId: {type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  status: {type:String , default: "P"}
}, { collection: 'orderitems'   })

export default mongoose.models?.OrderItem || mongoose.model('OrderItem', orderItemSchema)