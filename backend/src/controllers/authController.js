const bcrypt = require('bcryptjs')
const jwt    = require('jsonwebtoken')
const User   = require('../models/User')

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password)
      return res.status(400).json({ message: 'Semua field wajib diisi' })

    const exists = await User.findOne({ email })
    if (exists)
      return res.status(400).json({ message: 'Email sudah terdaftar' })

    const hashed = await bcrypt.hash(password, 10)
    const user   = await User.create({ name, email, password: hashed })

    res.status(201).json({
      token: generateToken(user._id),
      user:  { id: user._id, name: user.name, email: user.email, level: user.level, xp: user.xp, role: user.role },
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user)
      return res.status(400).json({ message: 'Email atau password salah' })

    const match = await bcrypt.compare(password, user.password)
    if (!match)
      return res.status(400).json({ message: 'Email atau password salah' })

    res.json({
      token: generateToken(user._id),
      user:  { id: user._id, name: user.name, email: user.email, level: user.level, xp: user.xp, role: user.role },
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = { register, login }
