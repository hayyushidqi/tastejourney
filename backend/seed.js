const mongoose = require('mongoose')
const dotenv   = require('dotenv')
dotenv.config()

const Food   = require('./src/models/Food')
const Course = require('./src/models/Course')

const foods = [
  { name: 'Chicken Ramen', description: 'Ramen Jepang dengan kaldu ayam kaya rasa', price: 8.50, rating: 4.8, category: 'food', country: 'Japan', ingredients: ['Noodles','Chicken','Egg','Seaweed'], isPopular: true, image: 'https://images.unsplash.com/photo-1614563637806-1d0e645e0940?w=400' },
  { name: 'Nasi Goreng',   description: 'Nasi goreng khas Indonesia yang lezat',    price: 5.00, rating: 4.9, category: 'food', country: 'Indonesia', ingredients: ['Rice','Egg','Soy Sauce','Shrimp'], isPopular: true, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400' },
  { name: 'Rendang',       description: 'Daging sapi berbumbu rempah khas Padang',  price: 9.00, rating: 4.9, category: 'food', country: 'Indonesia', ingredients: ['Beef','Coconut Milk','Lemongrass'], isPopular: true, image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400' },
  { name: 'Sate Ayam',    description: 'Sate ayam dengan bumbu kacang',             price: 6.00, rating: 4.7, category: 'food', country: 'Indonesia', ingredients: ['Chicken','Peanut Sauce','Lontong'], isPopular: false, image: 'https://images.unsplash.com/photo-1529563021893-cc83c992d75d?w=400' },
  { name: 'Margherita Pizza', description: 'Pizza Italia klasik dengan tomat & mozzarella', price: 11.00, rating: 4.7, category: 'food', country: 'Italy', ingredients: ['Dough','Tomato','Mozzarella','Basil'], isPopular: false, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400' },
  { name: 'Tteokbokki',   description: 'Kue beras pedas khas Korea',               price: 6.50, rating: 4.6, category: 'food', country: 'Korea', ingredients: ['Rice Cake','Gochujang','Fishcake'], isPopular: false, image: 'https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=400' },
]

const courses = [{
  title: 'Italian Pizza Masterclass',
  description: 'Belajar membuat pizza Italia asli dari nol',
  image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
  country: 'Italy',
  lessons: [
    { title: 'Introduction',         duration: '02:15', order: 1 },
    { title: 'Making The Dough',     duration: '06:30', order: 2 },
    { title: 'Pizza Sauce',          duration: '04:20', order: 3 },
    { title: 'Baking Perfect Pizza', duration: '07:50', order: 4 },
  ],
}]

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI)
  await Food.deleteMany()
  await Course.deleteMany()
  await Food.insertMany(foods)
  await Course.insertMany(courses)
  console.log('✅ Data berhasil dimasukkan ke MongoDB!')
  process.exit()
}

seed().catch(err => { console.error(err); process.exit(1) })
