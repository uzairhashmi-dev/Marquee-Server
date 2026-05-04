import express from "express";
import {
  createDish,
  updateDish,
  getAllDishes,
  getDishById,
  deleteDish,
  search,
} from "../controllers/dishController.js";
import { isLogin } from "../middleware/isAuthenticated.js";
import { dishValidator as DV, handleValidationErrors as HVE ,dishUpdateValidator as DUV} from "../middleware/validation/dishValidate.js";


const router = express.Router();
router.use(isLogin);
router.post("/create", DV, HVE, createDish);
router.get("/search", search);
router.put("/update/:id", DUV, HVE, updateDish);
router.get("/all", getAllDishes);
router.get("/:id", getDishById);
router.delete("/delete/:id", deleteDish);

export default router;


