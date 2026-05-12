const { ApiResponse } = require("../Utils/apiResponse");
const { apiError } = require("../Utils/apiErrorResponse");
const categoriModel = require("../Model/categori.model");
const {uploadImageCloudinary} = require("../Helpers/cloudinary.js");

// Create Categori controller
const categoriController = async (req, res) =>{
    try {
        const {name} = req.body;
        if(!req.files?.image || !name){
            return res.status(401).json(new apiError(false, "categori Image or Name missing!!", 401, null))
        };
        
        // is already exit categori in database
            const isAllreadyExist = await categoriModel.find({name : name});
            if(isAllreadyExist?.length){
                return res.status(401).json(new apiError(false, "All this exit in this category ", 401, null))
            };
           

        let imagePath = req.files.image[0]?.path; 
       const cloudinaryFile = await uploadImageCloudinary(imagePath);

        // Now save the categori information into database
        const saveCategori = await categoriModel.create({name, image: cloudinaryFile.secure_url});
        if(!saveCategori){
            return res.status(501).json(new apiError(false, "Categori Create failed", 501, null))
        }

        return res.status(200).json(new ApiResponse(false, "Categori Create Successfull", 200, saveCategori))
    } catch (error) {
        return res.status(501).json(new apiError(false, `error from create categori controller ${error}`, 501, null))
    }
}

// get All Categori
const gerAllCategori = async (req, res) =>{
    try {
        const allCategori = await categoriModel.find({});
        if(!allCategori){
            return res.status(401).json(new apiError(false, `Categori not found`, 401, null))
        }
        return res.status(200).json(new ApiResponse(false, "Categori Retrive Successfull", 200, allCategori))

    } catch (error) {
        return res.status(501).json(new apiError(false, `error from create categori controller ${error}`, 501, null))
    }
}
// Delete Categori
const deleteCategori = async(req, res) =>{
    
    try {
        const id = req.params.id;
    
        const deletedCategori = await categoriModel.findOneAndDelete({_id: id});
        if(!deletedCategori){
            return res.status(501).json(new apiError(false, `Categori Deleted Failed`, 501, null))
        }
        return res.status(200).json(new ApiResponse(false, "Categori Deleted Successfull", 200, deletedCategori))
    } catch (error) {
        return res.status(501).json(new apiError(false, `error from Delete categori controller ${error}`, 501, null))
    }
}

// get Single Categori
const getSingleCategori = async (req, res) =>{
    try {
        const {id} = req.params;
        const singleCategori = await categoriModel.findById(id);
        if(!singleCategori){
            return res.status(401).json(new apiError(false, `Categori not Found`, 401, null))
        }
        return res.status(200).json(new ApiResponse(false, "Categori Retrive Successfull", 200, singleCategori));

    } catch (error) {
        return res.status(501).json(new apiError(false, `error from Get Single categori controller ${error}`, 501, null))
    }
}

module.exports = { categoriController, gerAllCategori, deleteCategori, getSingleCategori }