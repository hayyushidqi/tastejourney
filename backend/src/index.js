const express   = require('express')
const cors      = require('cors')
const dotenv    = require('dotenv')
const connectDB = require('./config/db')

dotenv.config()
connectDB()

const app = express()

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS')
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200)
  }
  next()
})

app.use(express.json())

app.use('/api/auth',    require('./routes/auth'))
app.use('/api/foods',   require('./routes/food'))
app.use('/api/orders',  require('./routes/order'))
app.use('/api/cart',    require('./routes/cart'))
app.use('/api/profile', require('./routes/profile'))
app.use('/api/learn',   require('./routes/learn'))
app.use('/api/explore', require('./routes/explore'))

app.get('/', (req, res) => {
  res.json({ message: 'TasteJourney API jalan 🍜' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server jalan di port ${PORT}`)
})
