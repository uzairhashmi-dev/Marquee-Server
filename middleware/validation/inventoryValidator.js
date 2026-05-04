import { body, validationResult } from "express-validator";

export const inventoryValidator = [
  body("itemName")
    .trim()
    .escape()
    .isString()
    .withMessage("Item name must be a string")
    .matches(/^[a-zA-Z0-9\s().,-]+$/)
    .withMessage("Item name contains invalid characters")
    .isLength({ min: 2 })
    .withMessage("Item name must be at least 2 characters long"),

  body("category")
    .trim()
    .isString()
    .withMessage("Category must be a string")
    .isIn(["Furniture", "Lighting", "Décor", "Electronics", "Other"])
    .withMessage("Category must be one of: Furniture, Lighting, Décor, Electronics, Other"),

  body("totalQuantity")
    .isInt({ min: 0 })
    .withMessage("Total quantity must be a non-negative integer"),

  body("availableQuantity")
    .isInt({ min: 0 })
    .withMessage("Available quantity must be a non-negative integer")
    .custom((available, { req }) => {
      if (available > req.body.totalQuantity) {
        throw new Error("Available quantity cannot exceed total quantity");
      }
      return true;
    }),

  body("condition")
    .optional()
    .trim()
    .isIn(["Good", "Fair", "Poor"])
    .withMessage("Condition must be one of: Good, Fair, Poor"),

  body("description")
    .optional()
    .trim()
    .escape()
    .isString()
    .withMessage("Description must be a string")
    .isLength({ min: 5 })
    .withMessage("Description must be at least 5 characters long"),
];

export const updateInventoryValidator = [
  body("itemName")
    .optional({ checkFalsy: true })
    .trim()
    .escape()
    .isString()
    .withMessage("Item name must be a string")
    .matches(/^[a-zA-Z0-9\s().,-]+$/)
    .withMessage("Item name contains invalid characters")
    .isLength({ min: 2 })
    .withMessage("Item name must be at least 2 characters long"),

  body("category")
    .optional({ checkFalsy: true })
    .trim()
    .isString()
    .withMessage("Category must be a string")
    .isIn(["Furniture", "Lighting", "Décor", "Electronics", "Other"])
    .withMessage("Category must be one of: Furniture, Lighting, Décor, Electronics, Other"),

  body("totalQuantity")
    .optional({ checkFalsy: true })
    .isInt({ min: 0 })
    .withMessage("Total quantity must be a non-negative integer"),

  body("availableQuantity")
    .optional({ checkFalsy: true })
    .isInt({ min: 0 })
    .withMessage("Available quantity must be a non-negative integer")
    .custom((available, { req }) => {
      if (req.body.totalQuantity !== undefined && available > req.body.totalQuantity) {
        throw new Error("Available quantity cannot exceed total quantity");
      }
      return true;
    }),

  body("condition")
    .optional({ checkFalsy: true })
    .trim()
    .isIn(["Good", "Fair", "Poor"])
    .withMessage("Condition must be one of: Good, Fair, Poor"),

  body("description")
    .optional({ checkFalsy: true })
    .trim()
    .escape()
    .isString()
    .withMessage("Description must be a string")
    .isLength({ min: 5 })
    .withMessage("Description must be at least 5 characters long"),
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg,
      allErrors: errors.array(),
    });
  }
  next();
};