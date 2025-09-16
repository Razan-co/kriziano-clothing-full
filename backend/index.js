require('dotenv').config()
const express = require('express')
const cookieParser = require('cookie-parser')
const bodyParser = require('body-parser')
const connectDb = require('./config/connectDb')
const errorMiddleware = require('./middlewares/errorMiddleware')
const authRoute = require('./routes/authRoute')
const productRoute = require('./routes/productRoute')

const app = express()


app.use(express.json({limit:"50mb"}))              
app.use(cookieParser())                          
app.use(bodyParser.urlencoded({ extended: true })) 
app.use(bodyParser.json())                        


//routes
app.use('/api/v1/auth',authRoute)
app.use('/api/v1/products',productRoute)

app.use(errorMiddleware)

const PORT = process.env.PORT || 7777
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV} mode`)
  connectDb()
})
