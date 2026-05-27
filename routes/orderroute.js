import express from 'express'
import { placeOrder, placeOrderStripe, placeOrderRazorpay, allOrders, userOrders, updateStatus, verifyStripe, verifyRazorpay } from '../controllers/ordercontroller.js'
import adminAuth from '../middleware/adminauth.js'
import authUser from '../middleware/auth.js'

const orderRouter = express.Router()

orderRouter.post('/list', adminAuth, allOrders)
orderRouter.post('/status', adminAuth, updateStatus)

// payment api
orderRouter.post('/place', authUser, placeOrder)
orderRouter.post('/stripe', authUser, placeOrderStripe)
orderRouter.post('/razorpay', authUser, placeOrderRazorpay)

// user features
orderRouter.post('/userorders', authUser, userOrders)

// verify payent
orderRouter.post('/verifyStripe',authUser,verifyStripe)
orderRouter.post('/verifyRazorPay',authUser,verifyRazorpay)

export default orderRouter;