const Order = require('../models/Order')
const Cart  = require('../models/Cart')

// POST /api/orders — buat order dari cart
const createOrder = async (req, res) => {
  try {
    const { address } = req.body

    const cart = await Cart.findOne({ user: req.user.id })
    if (!cart || cart.items.length === 0)
      return res.status(400).json({ message: 'Cart kosong' })

    const total = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0)

    const order = await Order.create({
      user:    req.user.id,
      items:   cart.items.map(i => ({
        food:     i.food,
        name:     i.name,
        price:    i.price,
        quantity: i.quantity,
      })),
      total,
      address,
    })

    // Kosongkan cart setelah checkout
    await Cart.findOneAndUpdate({ user: req.user.id }, { items: [] })

    res.status(201).json(order)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/orders — riwayat order user
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/orders/:id — detail + tracking
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ message: 'Order tidak ditemukan' })
    if (order.user.toString() !== req.user.id)
      return res.status(403).json({ message: 'Akses ditolak' })
    res.json(order)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// PATCH /api/orders/:id/status — update status tracking
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
    if (!order) return res.status(404).json({ message: 'Order tidak ditemukan' })
    res.json(order)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = { createOrder, getMyOrders, getOrderById, updateOrderStatus }
