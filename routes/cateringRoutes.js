import express from "express";
import {
  createCateringPackage,
  updateCateringPackage,
  getAllCateringPackages,
  getCateringPackageById,
  deleteCateringPackage,
  search
} from "../controllers/cateringController.js";
import isLogin from "../middleware/isAuthenticated.js";
import {
  cateringPackageValidator as CPV,
  updateCateringPackageValidator as UCPV,
  handleValidationErrors as HVE
} from "../middleware/validation/cateringValidate.js";

const router = express.Router();

router.use(isLogin);

router.post("/create", CPV, HVE, createCateringPackage);
router.put("/update/:id", UCPV, HVE, updateCateringPackage);
router.get("/all", getAllCateringPackages);
router.get("/getCateringById/:id", getCateringPackageById);
router.delete("/delete/:id", deleteCateringPackage);
router.get("/search", search);

export default router;

