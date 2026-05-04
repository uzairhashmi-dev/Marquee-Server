import decorationModel from "../models/decorationModel.js";
import mongoose from "mongoose";

// Create decoration Data
export const createDecoration = async (req, res) => {
  try {
    const {name,type,price,description}=req.body;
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
        message: "Forbidden - Only admin or manager can create decoration",
        success: false,
        data: null
      });
    }
    // http://localhost:8000/api/auth/login

const alreadyExists = await decorationModel.findOne({ name: {$regex: new RegExp(`^${name}$`, 'i')} });
if (alreadyExists) {
  return res.status(400).json({
    message: "This decoration already exists",
    success: false,
    data: null
  });
}
      const newcate = await decorationModel.create({
        name,
        type,
        description,
        price
       });
        if(!newcate){
            return res.status(400).json({
                message: "Category not created",
                success: false,
                data: null
            });
        }

        res.status(200).json({
            message: "Category created successfully",
            success: true,
            data: newcate
        });

  }
  catch (err) {
    console.log(err);
    res.status(500).json({
        message: "Server Error",
        success: false,
        data: null
  })
}
};
// Update decoration Data
export const updateDecoration = async (req, res) => {
  try {
    const { id } = req.params;
    const {name,type,price,description} = req.body;
    const userRole = req.role;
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
        message: "Invalid Decoration Package ID",
        success: false,
        data: null,
      });
    }

     if (userRole !== "admin" && userRole !== "manager") {
      return res.status(403).json({
        message: "Forbidden - Only admin or manager can create decoration",
        success: false,
        data: null
      });
    } 





    const Data = await decorationModel.findById(id);

    if (!Data) {
      return res.status(404).json({
        message: "Decoration Package not found",
        success: false,
        data: null
      });
    }
 

   if (name) {
      Data.name = name || Data.name;
    }
    if (type) {
      Data.type = type || Data.type;
    }
    if (price) {
      Data.price = price || Data.price;
    }
    if (description) {
      Data.description = description || Data.description;
    }

    await Data.save();

    res.status(200).json({
      message: " Updated Successfully",
      success: true,
      data: Data,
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
// Get All decoration Data
export const getAllDecorations = async (req, res) => {
  try {
         const userId = req.id;
          if (!mongoose.Types.ObjectId.isValid(userId)) {
          return res.status(400).json({
            message: "Invalid User ID",
            success: false,
            data: null
          });
        }
    const decorations = await decorationModel.find();
    if(!decorations){
    res.status(404).json({
     message: "Decorations Packages not found",
     success: false,
     data: null
    })
   }

    res.status(200).json({
      message: "Decorations fetched successfully",
      success: true,
      data: decorations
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
// Get single decoration Data
export const getDecorationById = async (req, res) => {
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
        message: "Invalid Decoration Package ID",
        success: false,
        data: null,
      });
    }


const decoration = await decorationModel.findById(id);

if (!decoration) {
      return res.status(404).json({
        message: "Decoration Data not found",
        success: false,
        data: null
      });
    }

    res.status(200).json({
      message: "Decoration fetched successfully",
      success: true,
      data: decoration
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
// Delete decoration Data
export const deleteDecoration = async (req, res) => {
  try {
   const { id } = req.params;
    const userRole = req.role;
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
        message: "Invalid Decoration Package ID",
        success: false,
        data: null,
      });
    }

        if (userRole !== "admin" && userRole !== "manager") {
      return res.status(403).json({
        message: "Forbidden - Only admin or manager can create decoration",
        success: false,
        data: null
      });
    }

    const deletedDecoration = await decorationModel.findByIdAndDelete(id);

    if (!deletedDecoration) {
      return res.status(404).json({
        message: "Decoration Data not found",
        success: false,
        data: null
      });
    }

    res.status(200).json({
      message: "Decoration Data deleted successfully",
      success: true,
      data: deletedDecoration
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
export const search = async (req, res) => {
  try {
    let searchTerm = req.query.search;

    if (!searchTerm) {
      return res.status(400).json({
        success: false,
        message: "Search term is required"
      });
    }

    const findData = {
      $or: [
        { name: { $regex: searchTerm, $options: "i" } }
      ]
    };

    const SearchName = await decorationModel.find(findData)
      if(SearchName.length === 0 || !SearchName){
        return res.status(404).json({
          success: false,
          message: "Decoration not found"
        });
      }

    res.status(200).json({
      success: true,
      data: SearchName
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};


