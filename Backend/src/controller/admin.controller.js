const adminModel = require("../models/admin.model")
//const foodPartnerModel = require("../models/foodpartner.model")
const bcrypt = require('bcryptjs');
//const commentModel = require('../models/comment.model')
//const foodModel = require('../models/food.model')
const jwt = require('jsonwebtoken')
const roomModel=require("../models/room.model")
const userModel=require("../models/user.model")


// ====================== USER REGISTER ======================
async function registerAdmin(req, res) {
    const { fullName, email, password, phonenumber } = req.body

    const isAdminAlreadyExist = await adminModel.findOne({ email })

    if (isAdminAlreadyExist) {
        return res.status(400).json({
            message: "Admin already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await adminModel.create({
        fullName,
        email,
        password:hashedPassword,
        phonenumber
    })

    const token = jwt.sign(
        { id: admin._id },
        process.env.JWT_SECRET
    )

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "None"
    })

    return res.status(201).json({
        message: "Admin registered successfully",
        user: {
            _id: admin._id,
            email: admin.email,
            fullName: admin.fullName
        }
    })
}


// ====================== ADMIN LOGIN ======================
async function loginAdmin(req, res) {
    const { email, password } = req.body;

    const admin = await adminModel.findOne({ email })

    if (!admin) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password)

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign(
        { id: admin._id },
        process.env.JWT_SECRET
    )

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "None"
    })

    return res.status(200).json({
        message: "Admin logged in successfully",
        user: {
            _id: admin._id,
            email: admin.email,
            fullName: admin.fullName
        },
        token
    })
}




// ====================== LOGOUT ADMIN ======================
function logoutAdmin(req, res) {
    res.clearCookie("token", {
        httpOnly: true,
        secure: true,
        sameSite: "None"
    });

    return res.status(200).json({
        message: "Admin logged out successfully"
    })
}

//==========================room add====================================
const roomAdd=async(req,res)=>{
    const{roomNo,email,capacity,costperhead}=req.body
    const room=await roomModel.create({
        roomNo,email,capacity,costperhead,
        occupied:0
    })
    return res.status(201).json({
        message:"Room added successfully",
        room
    })
}

const roomShow=async(req,res)=>{
    const rooms=await roomModel.find().populate("students")
    return res.status(200).json({
        message:"Rooms shown successfully",
        rooms
    })
}

const roomDelete=async(req,res)=>{
    const {id}=req.params
    const room=await roomModel.findByIdAndDelete(id)
    return res.status(200).json({
        message:"Room deleted successfully"
    })
}
const roomEdit=async(req,res)=>{
const {id}=req.params
const {roomNo,capacity,occupied,costperhead}=req.body
const room=await roomModel.findByIdAndUpdate(id,{roomNo,capacity,occupied,costperhead},{new:true})
return res.status(200).json({
    message:"Room updated successfully",
    room
})


}
const getoneroom=async(req,res)=>{
    const{id}=req.params
    const room=await roomModel.findById(id)
    return res.status(200).json({
        message:"Room shown successfully",
        room
    })
}
const allusers=async(req,res)=>{
    const users=await userModel.find().populate("selectRoom")
    return res.status(200).json({
        message:"Users shown successfully",
        users
    })
}




// ====================== EXPORTS ======================
module.exports = {
    registerAdmin,
    loginAdmin,
    logoutAdmin,
    roomAdd,
    roomShow,
    roomDelete,
    roomEdit,
    getoneroom,
    allusers
}