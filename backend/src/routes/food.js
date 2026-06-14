const router = require('express').Router()
const { getAllFoods, getPopularFoods, getFoodById } = require('../controllers/foodController')

router.get('/',          getAllFoods)
router.get('/popular',   getPopularFoods)
router.get('/:id',       getFoodById)

module.exports = router
