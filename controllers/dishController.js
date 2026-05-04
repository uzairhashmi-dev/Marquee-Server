
import dishModel from "../models/dishModel.js";
import mongoose from "mongoose";


// Create Dish
export const createDish = async (req, res) => {
  try {

    const { dishName, description } = req.body;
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
        message: "Forbidden - Only admin or manager can create dish",
        success: false,
        data: null,
      });
    }

    const alreadyExists = await dishModel.findOne({
      dishName: { $regex: new RegExp(`^${dishName}$`, "i") },
    });
    if (alreadyExists) {
      return res.status(400).json({
        message: "This dish already exists",
        success: false,
        data: null,
      });
    }

    const newDish = await dishModel.create({ dishName, description });
    if (!newDish) {
      return res.status(400).json({
        message: "Dish not created",
        success: false,
        data: null,
      });
    }

    res.status(200).json({
      message: "Dish created successfully",
      success: true,
      data: newDish,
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
// Update Dish
export const updateDish = async (req, res) => {
try {

    const { id } = req.params;
    const { dishName, description } = req.body;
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
        message: "Invalid Dish ID",
        success: false,
        data: null,
      });
    }

    if (userRole !== "admin" && userRole !== "manager") {
      return res.status(403).json({
        message: "Forbidden - Only admin or manager can update dish",
        success: false,
        data: null,
      });
    }

    const dish = await dishModel.findById(id);
    if (!dish) {
      return res.status(404).json({
        message: "Dish not found",
        success: false,
        data: null,
      });
    }
    // Same name check (exclude current dish)
    if (dishName) {
      const nameExists = await dishModel.findOne({
        dishName: { $regex: new RegExp(`^${dishName}$`, "i") },
        _id: { $ne: id },
      });
      if (nameExists) {
        return res.status(400).json({
          message: "Dish name already exists",
          success: false,
          data: null,
        });
      }
    }

if (dishName) {
      dish.dishName = dishName || dish.dishName;
    }
   
if (description) {
      dish.description = description || dish.description;
    }

    await dish.save();

    res.status(200).json({
      message: "Dish updated successfully",
      success: true,
      data: dish,
    });
  } 
  catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null,
    });
  }
};
// Get All Dishes
export const getAllDishes = async (req, res) => {
  try {
    const userId = req.id;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null,
      });
    }

    const dishes = await dishModel.find();
    if (!dishes) {
      return res.status(404).json({
        message: "No dishes found",
        success: false,
        data: null,
      });
    }

    res.status(200).json({
      message: "Dishes fetched successfully",
      success: true,
      data: dishes,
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
// Get Single Dish
export const getDishById = async (req, res) => {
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
        message: "Invalid Dish ID",
        success: false,
        data: null,
      });
    }

    const dish = await dishModel.findById(id);
    if (!dish) {
      return res.status(404).json({
        message: "Dish not found",
        success: false,
        data: null,
      });
    }

    res.status(200).json({
      message: "Dish fetched successfully",
      success: true,
      data: dish,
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
// Delete Dish
export const deleteDish = async (req, res) => {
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
        message: "Invalid Dish ID",
        success: false,
        data: null,
      });
    }

    if (userRole !== "admin" && userRole !== "manager") {
      return res.status(403).json({
        message: "Forbidden - Only admin or manager can delete dish",
        success: false,
        data: null,
      });
    }

    const deletedDish = await dishModel.findByIdAndDelete(id);
    if (!deletedDish) {
      return res.status(404).json({
        message: "Dish not found",
        success: false,
        data: null,
      });
    }

    res.status(200).json({
      message: "Dish deleted successfully",
      success: true,
      data: deletedDish,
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
// Search Dishes
export const search = async (req, res) => {
  try {
    const searchTerm = req.query.search;

    if (!searchTerm) {
      return res.status(400).json({
        success: false,
        message: "Search term is required"
      });
    }

    const findData = {
      $or: [
        { dishName: { $regex: searchTerm, $options: "i" } }
      ]
    };

    const SearchName = await dishModel.find(findData)
      if(SearchName.length === 0 || !SearchName){
        return res.status(404).json({
          success: false,
          message: "Dish not found"
        });
      }

    res.status(200).json({
      success: true,
      data: SearchName
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

