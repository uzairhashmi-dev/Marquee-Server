import cateringModel from "../models/cateringModel.js";
import mongoose from "mongoose";

// Create Catering Package
export const createCateringPackage = async (req, res) => {
  try {
    const { packageName, description, dishes, pricePerHead } = req.body;
    const userId = req.id;
    const userRole = req.role;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null
      });
    }

    if (userRole !== "admin" && userRole !== "manager") {
      return res.status(403).json({
        message: "Forbidden - Only admin or manager can create catering package",
        success: false,
        data: null
      });
    }

    const alreadyExists = await cateringModel.findOne({
      packageName: { $regex: new RegExp(`^${packageName}$`, "i") }
    });

    if (alreadyExists) {
      return res.status(400).json({
        message: "This catering package already exists",
        success: false,
        data: null
      });
    }

    const newPackage = await cateringModel.create({
      packageName,
      description,
      dishes,
      pricePerHead
    });

    if (!newPackage) {
      return res.status(400).json({
        message: "Catering package not created",
        success: false,
        data: null
      });
    }

    res.status(201).json({
      message: "Catering package created successfully",
      success: true,
      data: newPackage
    });

  } 
catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null
    });
  }

};
// Update Catering Package
export const updateCateringPackage = async (req, res) => {
  try {
    const { id } = req.params;
    const { packageName, description, dishes, pricePerHead } = req.body;
    const userId = req.id;
    const userRole = req.role;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Catering Package ID",
        success: false,
        data: null
      });
    }

    if (userRole !== "admin" && userRole !== "manager") {
      return res.status(403).json({
        message: "Forbidden - Only admin or manager can update catering package",
        success: false,
        data: null
      });
    }

    const Data = await cateringModel.findById(id);

    if (!Data) {
      return res.status(404).json({
        message: "Catering Package not found",
        success: false,
        data: null
      });
    }

    if (packageName) {
      const nameExists = await cateringModel.findOne({
        packageName: { $regex: new RegExp(`^${packageName}$`, "i") },
        _id: { $ne: id },
      });
      if (nameExists) {
        return res.status(400).json({
          message: "Package name already exists",
          success: false,
          data: null
        });
      }
    }

    if (packageName) {Data.packageName = packageName || Data.packageName;}
    if (description) {Data.description = description || Data.description;}
    if (dishes) {Data.dishes = dishes || Data.dishes;}
    if (pricePerHead) {Data.pricePerHead = pricePerHead || Data.pricePerHead;}
   
    await Data.save();

    res.status(200).json({
      message: "Catering Package updated successfully",
      success: true,
      data: Data
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null
    });
  }
};

// Get All Catering Packages
export const getAllCateringPackages = async (req, res) => {
  try {
    const userId = req.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null
      });
    }

    const packages = await cateringModel.find().populate("dishes");

    if (packages.length === 0 || !packages) {
      return res.status(404).json({
        message: "Catering Packages not found",
        success: false,
        data: null
      });
    }

    res.status(200).json({
      message: "Catering Packages fetched successfully",
      success: true,
      data: packages
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null
    });
  }
};

// Get Single Catering Package
export const getCateringPackageById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Catering Package ID",
        success: false,
        data: null
      });
    }

    const packageData = await cateringModel.findById(id)

    if (!packageData) {
      return res.status(404).json({
        message: "Catering Package not found",
        success: false,
        data: null
      });
    }

    res.status(200).json({
      message: "Catering Package fetched successfully",
      success: true,
      data: packageData
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null
    });
  }
};

// Delete Catering Package
export const deleteCateringPackage = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.id;
    const userRole = req.role;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Catering Package ID",
        success: false,
        data: null
      });
    }

    if (userRole !== "admin" && userRole !== "manager") {
      return res.status(403).json({
        message: "Forbidden - Only admin or manager can delete catering package",
        success: false,
        data: null
      });
    }

    const deletedPackage = await cateringModel.findByIdAndDelete(id);

    if (!deletedPackage) {
      return res.status(404).json({
        message: "Catering Package not found",
        success: false,
        data: null
      });
    }

    res.status(200).json({
      message: "Catering Package deleted successfully",
      success: true,
      data: deletedPackage
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null
    });
  }
};

// search Catering Packages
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
        { packageName: { $regex: searchTerm, $options: "i" } }
      ]
    };

    const SearchName = await cateringModel.find(findData)
      if(!SearchName || SearchName.length === 0){
        return res.status(404).json({
          success: false,
          message: "Catering Package not found"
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

