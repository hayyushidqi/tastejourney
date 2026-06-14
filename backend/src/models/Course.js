const mongoose = require('mongoose')

const courseSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String },
  image:       { type: String },
  country:     { type: String },
  lessons: [{
    title:    String,
    duration: String,   // '02:15'
    videoUrl: String,
    order:    Number,
  }],
  enrolledUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  progress: [{
    user:           { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    completedLessons: [Number],
    percent:        { type: Number, default: 0 },
  }],
}, { timestamps: true })

module.exports = mongoose.model('Course', courseSchema)
