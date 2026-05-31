const express=require('express')
const userController=require("../controller/user.controller")
const middleware=require("../middleware/auth.middleware")
const router=express.Router();
//router.get('/select/room/:id',middleware.authUserMiddleware,userController.selectRoom)

module.exports=router
