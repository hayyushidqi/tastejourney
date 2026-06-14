const Course = require('../models/Course')

// GET /api/learn — semua kursus
const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find().select('-progress')
    res.json(courses)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/learn/:id — detail kursus + progress user
const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
    if (!course) return res.status(404).json({ message: 'Kursus tidak ditemukan' })

    const userProgress = course.progress.find(p => p.user.toString() === req.user.id)

    res.json({
      ...course.toObject(),
      myProgress: userProgress || { completedLessons: [], percent: 0 },
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// POST /api/learn/:id/enroll
const enrollCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
    if (!course) return res.status(404).json({ message: 'Kursus tidak ditemukan' })

    if (!course.enrolledUsers.includes(req.user.id)) {
      course.enrolledUsers.push(req.user.id)
      course.progress.push({ user: req.user.id, completedLessons: [], percent: 0 })
      await course.save()
    }

    res.json({ message: 'Berhasil enroll' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// PATCH /api/learn/:id/progress — tandai lesson selesai
const updateProgress = async (req, res) => {
  try {
    const { lessonOrder } = req.body
    const course = await Course.findById(req.params.id)
    if (!course) return res.status(404).json({ message: 'Kursus tidak ditemukan' })

    const prog = course.progress.find(p => p.user.toString() === req.user.id)
    if (!prog) return res.status(400).json({ message: 'Belum enroll' })

    if (!prog.completedLessons.includes(lessonOrder)) {
      prog.completedLessons.push(lessonOrder)
    }

    prog.percent = Math.round((prog.completedLessons.length / course.lessons.length) * 100)
    await course.save()

    res.json({ completedLessons: prog.completedLessons, percent: prog.percent })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = { getAllCourses, getCourseById, enrollCourse, updateProgress }
