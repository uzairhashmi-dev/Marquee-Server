import { body, validationResult } from "express-validator";

export const eventValidator = [
  body("eventName")
    .trim()
    .escape()
    .isString()
    .withMessage("Event name must be a string")
    .matches(/^[a-zA-Z0-9\s().,'&-]+$/)
    .withMessage("Event name contains invalid characters")
    .isLength({ min: 3 })
    .withMessage("Event name must be at least 3 characters long"),

  body("clientName")
    .trim()
    .escape()
    .isString()
    .withMessage("Client name must be a string")
    .matches(/^[a-zA-Z\s&]+$/)
    .withMessage("Client name must contain alphabetic characters only")
    .isLength({ min: 2 })
    .withMessage("Client name must be at least 2 characters long"),

  body("eventDate")
    .notEmpty()
    .withMessage("Event date is required")
    .isISO8601()
    .withMessage("Event date must be a valid date (YYYY-MM-DD)")
    .custom((value) => {
      if (new Date(value) < new Date()) {
        throw new Error("Event date cannot be in the past");
      }
      return true;
    }),

  body("startTime")
    .trim()
    .notEmpty()
    .withMessage("Start time is required")
    .matches(/^([0-1]\d|2[0-3]):([0-5]\d)\s?(AM|PM)$/i)
    .withMessage("Start time must be in format HH:MM AM/PM"),

  body("endTime")
    .trim()
    .notEmpty()
    .withMessage("End time is required")
    .matches(/^([0-1]\d|2[0-3]):([0-5]\d)\s?(AM|PM)$/i)
    .withMessage("End time must be in format HH:MM AM/PM"),

  body("venue")
    .trim()
    .escape()
    .isString()
    .withMessage("Venue must be a string")
    .isLength({ min: 3 })
    .withMessage("Venue must be at least 3 characters long"),

  body("guestCount")
    .isInt({ min: 1 })
    .withMessage("Guest count must be a positive integer"),

  body("eventType")
    .trim()
    .isIn(["Wedding", "Birthday", "Corporate", "Engagement", "Mehndi", "Other"])
    .withMessage("Event type must be one of: Wedding, Birthday, Corporate, Engagement, Mehndi, Other"),

  body("status")
    .optional()
    .trim()
    .isIn(["Upcoming", "Ongoing", "Completed", "Cancelled"])
    .withMessage("Status must be one of: Upcoming, Ongoing, Completed, Cancelled"),

  body("description")
    .optional()
    .trim()
    .escape()
    .isString()
    .withMessage("Description must be a string")
    .isLength({ min: 5 })
    .withMessage("Description must be at least 5 characters long"),
];

export const updateEventValidator = [
  body("eventName")
    .optional({ checkFalsy: true })
    .trim()
    .escape()
    .isString()
    .withMessage("Event name must be a string")
    .matches(/^[a-zA-Z0-9\s().,'&-]+$/)
    .withMessage("Event name contains invalid characters")
    .isLength({ min: 3 })
    .withMessage("Event name must be at least 3 characters long"),

  body("clientName")
    .optional({ checkFalsy: true })
    .trim()
    .escape()
    .isString()
    .withMessage("Client name must be a string")
    .matches(/^[a-zA-Z\s&]+$/)
    .withMessage("Client name must contain alphabetic characters only")
    .isLength({ min: 2 })
    .withMessage("Client name must be at least 2 characters long"),

  body("eventDate")
    .optional({ checkFalsy: true })
    .isISO8601()
    .withMessage("Event date must be a valid date (YYYY-MM-DD)")
    .custom((value) => {
      if (new Date(value) < new Date()) {
        throw new Error("Event date cannot be in the past");
      }
      return true;
    }),

  body("startTime")
    .optional({ checkFalsy: true })
    .trim()
    .matches(/^([0-1]\d|2[0-3]):([0-5]\d)\s?(AM|PM)$/i)
    .withMessage("Start time must be in format HH:MM AM/PM"),

  body("endTime")
    .optional({ checkFalsy: true })
    .trim()
    .matches(/^([0-1]\d|2[0-3]):([0-5]\d)\s?(AM|PM)$/i)
    .withMessage("End time must be in format HH:MM AM/PM"),

  body("venue")
    .optional({ checkFalsy: true })
    .trim()
    .escape()
    .isString()
    .withMessage("Venue must be a string")
    .isLength({ min: 3 })
    .withMessage("Venue must be at least 3 characters long"),

  body("guestCount")
    .optional({ checkFalsy: true })
    .isInt({ min: 1 })
    .withMessage("Guest count must be a positive integer"),

  body("eventType")
    .optional({ checkFalsy: true })
    .trim()
    .isIn(["Wedding", "Birthday", "Corporate", "Engagement", "Mehndi", "Other"])
    .withMessage("Event type must be one of: Wedding, Birthday, Corporate, Engagement, Mehndi, Other"),

  body("status")
    .optional({ checkFalsy: true })
    .trim()
    .isIn(["Upcoming", "Ongoing", "Completed", "Cancelled"])
    .withMessage("Status must be one of: Upcoming, Ongoing, Completed, Cancelled"),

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