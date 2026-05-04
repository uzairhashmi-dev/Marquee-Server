import express from "express";  
import { createBooking, getBookings } from "../controllers/bookingController.js";
import isLogin from "../middleware/isAuthenticated.js";
const router=express.Router();  

router.post("/createBooking",isLogin,createBooking) 
router.get("/getBookings",isLogin,getBookings)

export default router

