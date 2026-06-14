const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    food:     { type: mongoose.Schema.Types.ObjectId, ref: 'Food' },
    name:     String,
    price:    Number,
    quantity: { type: Number, default: 1 },
  }],
  total:   { type: Number, required: true },
  status:  {
    type: String,
    enum: ['confirmed', 'preparing', 'on_the_way', 'delivered'],
    default: 'confirmed',
  },
  address:     { type: String },
  estimatedAt: { type: String, default: '25 - 30 min' },
}, { timestamps: true })

module.exports = mongoose.model('Order', orderSchema)
