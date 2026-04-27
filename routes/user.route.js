 import express from 'express'
import { signup,login, getAllUser, completeProfile,updateUser,deleteUser,toggleUserStatus } from '../controllers/user.controller.js';

 const router=express.Router();

 router.post("/signup",signup)
 router.post("/login",login)
 router.get("/getalluser",getAllUser)
 router.put("/completeprofile/:id",completeProfile)
 router.put("/update/:userId", updateUser);
 router.delete("/delete/:userId", deleteUser);
 router.patch("/status/:userId", toggleUserStatus);






 export default router ;