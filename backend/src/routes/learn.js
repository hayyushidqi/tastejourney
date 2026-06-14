const router   = require('express').Router()
const { protect } = require('../middleware/auth')
const { getAllCourses, getCourseById, enrollCourse, updateProgress } = require('../controllers/learnController')

router.get('/',                   getAllCourses)
router.get('/:id',     protect,   getCourseById)
router.post('/:id/enroll', protect, enrollCourse)
router.patch('/:id/progress', protect, updateProgress)

module.exports = router
