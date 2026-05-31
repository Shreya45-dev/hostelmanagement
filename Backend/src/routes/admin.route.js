const express=require('express')
const adminController=require("../controller/admin.controller")
const middleware=require("../middleware/auth.middleware")
const router=express.Router();
router.post('/register',adminController.registerAdmin)
router.post('/login',adminController.loginAdmin)
router.get('/logout',adminController.logoutAdmin)
router.post('/room/add',middleware.adminMiddleware,adminController.roomAdd)
router.get('/room/show',middleware.adminMiddleware,adminController.roomShow)
router.delete('/room/delete/:id',middleware.adminMiddleware,adminController.roomDelete)
router.put('/room/edit/:id',middleware.adminMiddleware,adminController.roomEdit)
router.get('/room/:id',middleware.adminMiddleware,adminController.getoneroom)
router.get('/allusers',middleware.adminMiddleware,adminController.allusers)
module.exports=router
