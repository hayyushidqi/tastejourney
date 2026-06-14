const Food = require('../models/Food')

const COUNTRIES = ['Indonesia', 'Japan', 'Italy', 'Korea']

// GET /api/explore — list semua negara + jumlah makanan
const getCountries = async (req, res) => {
  try {
    const result = await Promise.all(
      COUNTRIES.map(async (country) => ({
        country,
        count: await Food.countDocuments({ country }),
      }))
    )
    res.json(result)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/explore/:country — makanan berdasarkan negara
const getFoodsByCountry = async (req, res) => {
  try {
    const { country } = req.params
    const foods = await Food.find({ country: { $regex: country, $options: 'i' } })
    res.json(foods)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = { getCountries, getFoodsByCountry }
