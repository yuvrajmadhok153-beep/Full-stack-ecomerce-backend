import userModel from "../models/usermodel.js";
import validator from 'validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

// user login
const loginUser = async (req, res) => {

    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email })

        if (!user) {
            return res.json({
                success: false,
                message: "User does not exist"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (isMatch) {
            const token = jwt.sign({
                id: user._id
            }, process.env.JWT_SECRET)

            res.json({
                success: true,
                token,
                message: "user loged in"
            })

        } else {
            return res.json({
                success: false,
                message: "Invalid credentials"
            })
        }

    } catch (error) {
        console.log("login api error", error)
        res.json({
            success: false,
            message: error.message
        })
    }

}

// user register
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;


        // checking user alredy exist or not
        const exists = await userModel.findOne({ email })
        if (exists) {
            return res.json({
                success: false,
                message: "user already exists"
            })
        }

        // validating email and strong password
        if (!validator.isEmail(email)) {
            return res.json({
                success: false,
                message: "Please enter a valid email"
            })
        }
        if (password.length < 8) {
            return res.json({
                success: false,
                message: "Please enter a strong password"
            })
        }

        // covert userpasword in hashing
        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = new userModel({
            name,
            email,
            password: hashedPassword
        })

        const user = await newUser.save();


        // provide token now
        const token = jwt.sign({
            _id: user._id
        }, process.env.JWT_SECRET)

        res.json({
            success: true,
            token,
            user
        })

    } catch (error) {
        console.log("register api error", Error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

// admin login
const adminLogin = async (req, res) => {

    try {
        const { email, password } = req.body;

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(email + password, process.env.JWT_SECRET)
            res.json({
                success: true,
                token,
            })

        } else {
            res.json({
                success: false,
                message: "Invalid credentials"
            })
        }

    } catch (error) {
        console.log("admin api error", error)
        res.json({
            success: false,
            message: error.message
        })
    }

}

export { loginUser, registerUser, adminLogin }