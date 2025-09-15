import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({
  name: {type: String, default:''},
  shippingAddress: {type: String, default:''},
  phoneNumber : {type: String, default:''},
  paymentDetails: {type: String, default:''},

  status: { type: String, default: 'P' },
  orderDate: { type: Date, default: Date.now },
  totalAmount: Number,
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { collection: 'orders' })

export default mongoose.models?.Order || mongoose.model('Order', orderSchema)