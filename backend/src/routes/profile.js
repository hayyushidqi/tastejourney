const router   = require('express').Router()
const { protect } = require('../middleware/auth')
const { getProfile, updateProfile, toggleFavorite } = require('../controllers/profileController')

router.use(protect)

router.get('/',                     getProfile)
router.put('/',                     updateProfile)
router.post('/favorites/:foodId',   toggleFavorite)

module.exports = router
