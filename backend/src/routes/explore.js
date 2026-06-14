const router = require('express').Router()
const { getCountries, getFoodsByCountry } = require('../controllers/exploreController')

router.get('/',           getCountries)
router.get('/:country',   getFoodsByCountry)

module.exports = router
