import express from "express";
import {
  createInventoryItem,
  updateInventoryItem,
  getAllInventoryItems,
  getInventoryItemById,
  deleteInventoryItem,
  searchInventoryItems,
} from "../controllers/inventoryController.js";
import isLogin from "../middleware/isAuthenticated.js";

const router = express.Router();

router.use(isLogin);

router.get("/search",  searchInventoryItems);
router.post("/",       createInventoryItem);
router.get("/",        getAllInventoryItems);
router.get("/:id",     getInventoryItemById);
router.put("/:id",     updateInventoryItem);
router.delete("/:id",  deleteInventoryItem);

export default router;