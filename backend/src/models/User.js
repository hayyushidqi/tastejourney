const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatar:   { type: String, default: '' },
  level:    { type: Number, default: 1 },
  xp:       { type: Number, default: 0 },
  role:     { type: String, default: 'Beginner Chef' },
  favorites:    [{ type: mongoose.Schema.Types.ObjectId, ref: 'Food' }],
  achievements: [{ type: String }],
}, { timestamps: true })

module.exports = mongoose.model('User', userSchema)
