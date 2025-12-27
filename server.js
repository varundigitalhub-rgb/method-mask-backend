require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

// Import routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/certificates', require('./routes/certificates'))
app.use('/api/clients', require('./routes/clients'))
app.use('/api/contacts', require('./routes/contacts'))
app.use('/api/videos', require('./routes/videos'))
app.use('/api/products', require('./routes/products'))
app.use('/api/homecontent', require('./routes/homecontent'))
// Add more routes as needed

const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/methodmask'

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('MongoDB connected')
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
  })
  .catch(err => {
    console.error('MongoDB connection error:', err)
    process.exit(1)
  })
