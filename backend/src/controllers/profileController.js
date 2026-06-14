const User  = require('../models/User')
const Order = require('../models/Order')

// GET /api/profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password').populate('favorites')
    if (!user) return res.status(404).json({ message: 'User tidak ditemukan' })

    const totalOrders = await Order.countDocuments({ user: req.user.id })

    res.json({ ...user.toObject(), totalOrders })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// PUT /api/profile
const updateProfile = async (req, res) => {
  try {
    const { name, avatar } = req.body
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, avatar },
      { new: true }
    ).select('-password')
    res.json(user)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// POST /api/profile/favorites/:foodId
const toggleFavorite = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    const foodId = req.params.foodId
    const idx = user.favorites.indexOf(foodId)

    if (idx > -1) {
      user.favorites.splice(idx, 1)
    } else {
      user.favorites.push(foodId)
    }

    await user.save()
    res.json({ favorites: user.favorites })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = { getProfile, updateProfile, toggleFavorite }
