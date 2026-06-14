const Food = require('../models/Food')

// GET /api/foods
const getAllFoods = async (req, res) => {
  try {
    const { country, category, search } = req.query
    const filter = {}

    if (country)  filter.country  = country
    if (category) filter.category = category
    if (search)   filter.name     = { $regex: search, $options: 'i' }

    const foods = await Food.find(filter)
    res.json(foods)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/foods/popular
const getPopularFoods = async (req, res) => {
  try {
    const foods = await Food.find({ isPopular: true }).limit(6)
    res.json(foods)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/foods/:id
const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id)
    if (!food) return res.status(404).json({ message: 'Makanan tidak ditemukan' })
    res.json(food)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = { getAllFoods, getPopularFoods, getFoodById }
