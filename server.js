import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userroute.js'
import productRouter from './routes/productroute.js'
import cartRouter from './routes/cartroute.js'
import adminAuth from './middleware/adminauth.js'
import orderModel from './models/ordermodel.js'
import orderRouter from './routes/orderroute.js'

const app = express();
connectDB();
connectCloudinary();

app.use(express.json())
app.use(cors())


app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)

app.listen(3000, () => {
    console.log("server is started")
})