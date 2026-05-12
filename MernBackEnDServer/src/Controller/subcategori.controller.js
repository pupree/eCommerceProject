const subCategoriModel = require("../Model/subCategori.model");
const categoriModel = require("../Model/categori.model");
const { ApiResponse } = require("../Utils/apiResponse");
const { apiError } = require("../Utils/apiErrorResponse");

const createSubCategori = async (req, res) =>{
     try {
        const {name, categori} = req.body;
        if(!name || !categori){
            return res.status(501).json(new apiError(false, `subCategori Crediantial missing!!`, 501, null))
        }

        // Check All ready exists this subCategori in Database
        const isExists = await subCategoriModel.find({name : name});
        if(isExists?.length){
            return res.status(501).json(new apiError(false, `${name} allReady Exists try another one`, 501, null))
        }
        // Save the subCategori information in database
        const saveSubCategori = await subCategoriModel.create({
            name: name,
            categori: categori,
        });
        if(!saveSubCategori){
            return res.status(501).json(new apiError(false, `subCategori create failed`, 501, null))
        }
        // Find the Categori
        const findCategori = await categoriModel.findOne({_id: categori});
        findCategori.subcategori.push(saveSubCategori._id);
        await findCategori.save();
        return res.status(200).json(new ApiResponse(false, "subCategori created Successfull", 200, saveSubCategori));
     } catch (error) {
        return res.status(501).json(new apiError(false, `error from  createSubcategori controller ${error}`, 501, null))
     }
}

const getAllSubCategori = async (req, res) => {
    try {
        const allSubCategori = await subCategoriModel.find().populate({
            path: "categori",
            select: "-subcategori -createdAt -updatedAt"
        });
        if(!allSubCategori){
            return res.status(401).json(new apiError(false, `subCategori not found`, 401, null))
        }
        return res.status(200).json(new ApiResponse(false, "All subCategori Retrive Successfull", 200, allSubCategori));
    } catch (error) {
        return res.status(501).json(new apiError(false, `get All subCategori Controller Error : ${error}`, 501, null))
    }
}

// get Single sub categori
const singleSubCategori = async (req, res) =>{
    try {
        const {name}  = req.params;
        const singleItem = await subCategoriModel.findOne({_id: name }).populate('categori');
        if(!singleItem){
            return res.status(501).json(new apiError(false, `get Single subCategori not found`, 501, null))
        }
        return res.status(200).json(new ApiResponse(false, "Single subCategori Retrive Successfull", 200, singleItem));
    } catch (error) {
        return res.status(501).json(new apiError(false, `get Single subCategori Controller Error : ${error}`, 501, null))
    }
}

// update subCategori
const updateSubCategori = async (req, res) =>{
    try {
        const {name} = req.params;
        const updateSubCategori = await subCategoriModel.findByOneAndUpdate({_id: name},
            {...req.body},
            {
                new: true,
            }
        )
        if (!updateSubCategori) {
            return res.status(501).json(new apiError(false, `Update subCategori Failed`, 501, null))
        }
        return res.status(200).json(new ApiResponse(false, "Update subCategori Retrive Successfull", 200, updateSubCategori));
    } catch (error) {
        return res.status(501).json(new apiError(false, `Update subCategori Controller Error : ${error}`, 501, null))
    }
}

// delete suvCaregori
const deleteSubCategori = async (req, res) => {
    try {
        const {name} =req.params;
        const deletedSubCategori = await subCategoriModel.findOneAndDelete({_id: name});
        if (!deletedSubCategori) {
            return res.status(501).json(new apiError(false, `subCategori Deleted Failed`, 501, null));
        }
        return res.status(200).json(new ApiResponse(false, "subCategori Deleted Successfull", 200, deletedSubCategori));
    } catch (error) {
        return res.status(501).json(new apiError(false, `get Delete subCategori Controller Error : ${error}`, 501, null));
    }
}


module.exports = {createSubCategori, getAllSubCategori, singleSubCategori, updateSubCategori, deleteSubCategori};
