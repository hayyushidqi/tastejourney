const Cart = require('../models/Cart')

// GET /api/cart
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
    res.json(cart || { items: [] })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// POST /api/cart  — tambah item
const addToCart = async (req, res) => {
  try {
    const { foodId, name, price, image, quantity = 1 } = req.body

    let cart = await Cart.findOne({ user: req.user.id })

    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [] })
    }

    const idx = cart.items.findIndex(i => i.food?.toString() === foodId)

    if (idx > -1) {
      cart.items[idx].quantity += quantity
    } else {
      cart.items.push({ food: foodId, name, price, image, quantity })
    }

    await cart.save()
    res.json(cart)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// PUT /api/cart/:foodId — update quantity
const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body
    const cart = await Cart.findOne({ user: req.user.id })
    if (!cart) return res.status(404).json({ message: 'Cart tidak ditemukan' })

    const item = cart.items.find(i => i.food?.toString() === req.params.foodId)
    if (!item) return res.status(404).json({ message: 'Item tidak ditemukan' })

    if (quantity <= 0) {
      cart.items = cart.items.filter(i => i.food?.toString() !== req.params.foodId)
    } else {
      item.quantity = quantity
    }

    await cart.save()
    res.json(cart)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// DELETE /api/cart/:foodId — hapus item
const removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
    if (!cart) return res.status(404).json({ message: 'Cart tidak ditemukan' })

    cart.items = cart.items.filter(i => i.food?.toString() !== req.params.foodId)
    await cart.save()
    res.json(cart)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// DELETE /api/cart — kosongkan cart
const clearCart = async (req, res) => {
  try {
    await Cart.findOneAndUpdate({ user: req.user.id }, { items: [] })
    res.json({ message: 'Cart dikosongkan' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart }
