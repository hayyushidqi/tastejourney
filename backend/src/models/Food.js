const mongoose = require('mongoose')

const foodSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String },
  image:       { type: String },
  price:       { type: Number, required: true },
  rating:      { type: Number, default: 4.5 },
  category:    { type: String },           // 'food' | 'drink' | 'dessert'
  country:     { type: String },           // 'Indonesia' | 'Japan' | 'Italy' | 'Korea'
  ingredients: [{ type: String }],
  isPopular:   { type: Boolean, default: false },
}, { timestamps: true })

module.exports = mongoose.model('Food', foodSchema)
