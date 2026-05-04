import { body, validationResult } from "express-validator";

export const decorationValidator = [
  body("name")
  .escape()
    .trim()
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage("Name must be alphabetic characters only")
    .isString()
    .withMessage("Name must be a string")
    .isLength({ min: 3 })
    .withMessage("Name must be at least 3 characters long"),
  body("type")
  .escape()
    .trim()
    .isString()
    .withMessage("Type must be a string")
    .isIn(["Premium", "Standard", "Basic"])
    .withMessage("Type must be one of Premium, Standard, or Basic"),
  body("price")
    .isNumeric()
    .withMessage("Price must be a number")
    .isLength({ min: 1 })
    .withMessage("Price must be at least 1 character long"),
  body("description")
  .escape()
    .trim()
    .isString()
    .withMessage("Description must be a string")
    .isLength({ min: 3 })
    .withMessage("Description must be at least 10 characters long")
    .matches(/^[a-zA-Z\s.,:\-_/]+$/)
    .withMessage(" Description must contain alphabetic characters"),
];
export const updateDecorationValidator = [
  body("name")
    .optional({ checkFalsy: true })
    .escape()
    .trim()
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage("Name must be alphabetic characters only")
    .isString()
    .withMessage("Name must be a string")
    .isLength({ min: 3 })
    .withMessage("Name must be at least 3 characters long"),
  body("type")
    .optional({ checkFalsy: true })
    .trim()
    .isString()
    .withMessage("Type must be a string")
    .isIn(["Premium", "Standard", "Basic"])
    .withMessage("Type must be one of Premium, Standard, or Basic"),
  body("price")
    .optional({ checkFalsy: true })
    .isNumeric()
    .withMessage("Price must be a number")
    .isLength({ min: 1 })
    .withMessage("Price must be at least 1 character long"),
  body("description")
    .optional({ checkFalsy: true })
    .escape()
    .trim()
    .isString()
    .withMessage("Description must be a string")
    .isLength({ min: 3 })
    .withMessage("Description must be at least 10 characters long")
    .matches(/^[a-zA-Z\s.,:\-_/]+$/)
    .withMessage(" Description must contain alphabetic characters"),
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg,
      allEorrors: errors.array(),
    });
  }
  next();
};





