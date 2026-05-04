import inventoryModel from "../models/inventoryModel.js";
import mongoose from "mongoose";

// Create Inventory Item
export const createInventoryItem = async (req, res) => {
  try {
    const { itemName, category, totalQuantity, availableQuantity, condition, description } = req.body;
    const userId = req.id;
    const userRole = req.role;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null,
      });
    }

    if (userRole !== "admin" && userRole !== "manager") {
      return res.status(403).json({
        message: "Forbidden - Only admin or manager can create inventory item",
        success: false,
        data: null,
      });
    }

    const alreadyExists = await inventoryModel.findOne({
      itemName: { $regex: new RegExp(`^${itemName}$`, "i") },
    });

    if (alreadyExists) {
      return res.status(400).json({
        message: "This inventory item already exists",
        success: false,
        data: null,
      });
    }

    const newItem = await inventoryModel.create({
      itemName,
      category,
      totalQuantity,
      availableQuantity,
      condition,
      description,
    });

    if (!newItem) {
      return res.status(400).json({
        message: "Inventory item not created",
        success: false,
        data: null,
      });
    }

    res.status(201).json({
      message: "Inventory item created successfully",
      success: true,
      data: newItem,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null,
    });
  }
};

// Update Inventory Item
export const updateInventoryItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { itemName, category, totalQuantity, availableQuantity, condition, description } = req.body;
    const userId = req.id;
    const userRole = req.role;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Inventory Item ID",
        success: false,
        data: null,
      });
    }

    if (userRole !== "admin" && userRole !== "manager") {
      return res.status(403).json({
        message: "Forbidden - Only admin or manager can update inventory item",
        success: false,
        data: null,
      });
    }

    const item = await inventoryModel.findById(id);

    if (!item) {
      return res.status(404).json({
        message: "Inventory item not found",
        success: false,
        data: null,
      });
    }

    if (itemName) {
      const nameExists = await inventoryModel.findOne({
        itemName: { $regex: new RegExp(`^${itemName}$`, "i") },
        _id: { $ne: id },
      });
      if (nameExists) {
        return res.status(400).json({
          message: "Item name already exists",
          success: false,
          data: null,
        });
      }
    }

    if (itemName) item.itemName = itemName;
    if (category) item.category = category;
    if (totalQuantity !== undefined) item.totalQuantity = totalQuantity;
    if (availableQuantity !== undefined) item.availableQuantity = availableQuantity;
    if (condition) item.condition = condition;
    if (description) item.description = description;

    await item.save();

    res.status(200).json({
      message: "Inventory item updated successfully",
      success: true,
      data: item,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null,
    });
  }
};

// Get All Inventory Items
export const getAllInventoryItems = async (req, res) => {
  try {
    const userId = req.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null,
      });
    }

    const items = await inventoryModel.find();

    if (items.length === 0) {
      return res.status(404).json({
        message: "No inventory items found",
        success: false,
        data: null,
      });
    }

    res.status(200).json({
      message: "Inventory items fetched successfully",
      success: true,
      data: items,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null,
    });
  }
};

// Get Single Inventory Item
export const getInventoryItemById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Inventory Item ID",
        success: false,
        data: null,
      });
    }

    const item = await inventoryModel.findById(id);

    if (!item) {
      return res.status(404).json({
        message: "Inventory item not found",
        success: false,
        data: null,
      });
    }

    res.status(200).json({
      message: "Inventory item fetched successfully",
      success: true,
      data: item,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null,
    });
  }
};

// Delete Inventory Item
export const deleteInventoryItem = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.id;
    const userRole = req.role;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Inventory Item ID",
        success: false,
        data: null,
      });
    }

    if (userRole !== "admin" && userRole !== "manager") {
      return res.status(403).json({
        message: "Forbidden - Only admin or manager can delete inventory item",
        success: false,
        data: null,
      });
    }

    const deletedItem = await inventoryModel.findByIdAndDelete(id);

    if (!deletedItem) {
      return res.status(404).json({
        message: "Inventory item not found",
        success: false,
        data: null,
      });
    }

    res.status(200).json({
      message: "Inventory item deleted successfully",
      success: true,
      data: deletedItem,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null,
    });
  }
};

// Search Inventory Items
export const searchInventoryItems = async (req, res) => {
  try {
    const searchTerm = req.query.search;

    if (!searchTerm) {
      return res.status(400).json({
        success: false,
        message: "Search term is required",
      });
    }

    const findData = {
      $or: [
        { itemName: { $regex: searchTerm, $options: "i" } },
        { category: { $regex: searchTerm, $options: "i" } },
        { condition: { $regex: searchTerm, $options: "i" } },
      ],
    };

    const results = await inventoryModel.find(findData);

    if (!results || results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No inventory items found",
      });
    }

    res.status(200).json({
      success: true,
      data: results,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};