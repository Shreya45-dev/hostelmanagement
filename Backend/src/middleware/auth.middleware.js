//const foodPartnerModel = require("../models/foodpartner.model");
const userModel=require("../models/user.model")
const adminModel=require("../models/admin.model")

const jwt=require('jsonwebtoken')

async function adminMiddleware (req,res,next){
    const token=req.cookies.token;   
    if(!token){
        return res.status(401).json({
            message:"Please login first"
        })
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
       // console.log(decoded.id)             { id: '68bb2e1f3f1eab89dc358094', iat: 1757151894 }
        const admin=await adminModel.findById(decoded.id)
        
        req.admin=admin
        console.log(req.admin)
        
        next()
    }
    catch(err){
        return res.status(401).json({
            

            message:"Invalid token"
        })
    }
}

async function authUserMiddleware(req,res,next){
    const token=req.cookies.token

    if(!token){
        return res.status(401).json({
            message:"Please login first"
        })
    }

    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        const user=await userModel.findById(decoded.id)
        req.user=user
        next()
    }
    catch(err){
        return res.status(401).json({
            message:"INvalid Token"
        })
    }
}
module.exports={authUserMiddleware,adminMiddleware}