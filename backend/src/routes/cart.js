const router   = require('express').Router()
const { protect } = require('../middleware/auth')
const { getCart, addToCart, updateCartItem, removeFromCart, clearCart } = require('../controllers/cartController')

router.use(protect)

router.get('/',              getCart)
router.post('/',             addToCart)
router.put('/:foodId',       updateCartItem)
router.delete('/:foodId',    removeFromCart)
router.delete('/',           clearCart)

module.exports = router
