const express=require('express')
const authController=require("../controller/auth.controller")
const middleware=require("../middleware/auth.middleware")
const router=express.Router();
router.post('/user/register',authController.registerUser)
router.post('/user/login',authController.loginUser)
router.get('/user/logout',authController.logoutUser)

router.get('/select/room/:id',middleware.authUserMiddleware,authController.selectRoom)
router.get("/my-room",middleware.authUserMiddleware,authController.userfind)
router.post("/pay-room",middleware.authUserMiddleware,authController.payRoom)


module.exports=router

