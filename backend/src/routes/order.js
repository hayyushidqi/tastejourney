const router   = require('express').Router()
const { protect } = require('../middleware/auth')
const { createOrder, getMyOrders, getOrderById, updateOrderStatus } = require('../controllers/orderController')

router.use(protect)

router.post('/',               createOrder)
router.get('/',                getMyOrders)
router.get('/:id',             getOrderById)
router.patch('/:id/status',    updateOrderStatus)

module.exports = router
