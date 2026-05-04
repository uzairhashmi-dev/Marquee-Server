import express from "express";
import {
  createEvent,
  updateEvent,
  getAllEvents,
  getEventById,
  deleteEvent,
  searchEvents,
} from "../controllers/eventController.js";
import {
  eventValidator,
  updateEventValidator,
  handleValidationErrors,
} from "../middleware/validation/eventValidator.js";
import { isLogin } from "../middleware/isAuthenticated.js";

const router = express.Router();

// Search — pehle rakho /:id se pehle
router.get("/search", isLogin, searchEvents);

// CRUD
router.post("/", isLogin, eventValidator, handleValidationErrors, createEvent);
router.get("/", isLogin, getAllEvents);
router.get("/:id", isLogin, getEventById);
router.put("/:id", isLogin, updateEventValidator, handleValidationErrors, updateEvent);
router.delete("/:id", isLogin, deleteEvent);

export default router;