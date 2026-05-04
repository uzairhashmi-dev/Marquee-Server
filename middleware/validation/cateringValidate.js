import { body, validationResult } from "express-validator";
import mongoose from "mongoose";

export const cateringPackageValidator = [
  body("packageName")
    .escape()
    .trim()
    .isString()
    .withMessage("Package name must be a string")
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage("Package name must contain alphabetic characters only")
    .isLength({ min: 3 })
    .withMessage("Package name must be at least 3 characters long"),

  body("description")
    .escape()
    .trim()
    .isString()
    .withMessage("Description must be a string")
    .isLength({ min: 5 })
    .withMessage("Description must be at least 5 characters long")
    .matches(/^[a-zA-Z\s.,:\-_/]+$/)
    .withMessage("Description must contain alphabetic characters"),
    
  body("dishes")
    .optional()
    .isArray()
    .withMessage("Dishes must be an array")
    .custom((dishes) => {
  for (let dish of dishes) {
    if (!mongoose.Types.ObjectId.isValid(dish)) {
      throw new Error("Each dish must be a valid MongoDB ObjectId");
    }
  }
  return true;
}),

  body("pricePerHead")
    .isNumeric()
    .withMessage("Price per head must be a number")
    .custom((value) => value >= 0)
    .withMessage("Price per head must be a positive number"),
];

export const updateCateringPackageValidator = [
  body("packageName")
    .optional({ checkFalsy: true })
    .escape()
    .trim()
    .isString()
    .withMessage("Package name must be a string")
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage("Package name must contain alphabetic characters only")
    .isLength({ min: 3 })
    .withMessage("Package name must be at least 3 characters long"),

  body("description")
    .optional({ checkFalsy: true })
    .escape()
    .trim()
    .isString()
    .withMessage("Description must be a string")
    .isLength({ min: 5 })
    .withMessage("Description must be at least 5 characters long")
    .matches(/^[a-zA-Z\s.,:\-_/]+$/)
    .withMessage("Description must contain alphabetic characters"),

  body("dishes")
    .optional()
    .isArray()
    .withMessage("Dishes must be an array")
    .custom((dishes) => {
  for (let dish of dishes) {
    if (!mongoose.Types.ObjectId.isValid(dish)) {
      throw new Error("Each dish must be a valid MongoDB ObjectId");
    }
  }
  return true;
}),
  
  body("pricePerHead")
    .optional({ checkFalsy: true })
    .isNumeric()
    .withMessage("Price per head must be a number")
    .custom((value) => value >= 0)
    .withMessage("Price per head must be a positive number"),
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg,
      allErrors: errors.array()
    });
  }
  next();
};