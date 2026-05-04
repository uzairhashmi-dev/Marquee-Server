import express from "express";
import { createDecoration, updateDecoration,getAllDecorations,getDecorationById,deleteDecoration,search } from "../controllers/decorationController.js";
import isLogin from "../middleware/isAuthenticated.js";
import { decorationValidator as DV,updateDecorationValidator as UDV ,handleValidationErrors as HVE } from "../middleware/validation/decorationValidate.js";
const router=express.Router();

router.use(isLogin);
router.post("/createDecoration",DV,HVE,createDecoration)
router.put("/updateDecoration/:id",UDV,HVE,updateDecoration)
router.get("/getAllDecorations",getAllDecorations)
router.get("/getDecorationById/:id",getDecorationById)
router.delete("/deleteDecoration/:id",deleteDecoration)
router.get("/search",search)

export default router

