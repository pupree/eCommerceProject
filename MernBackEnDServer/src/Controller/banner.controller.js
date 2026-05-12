const { ApiResponse } = require("../Utils/apiResponse");
const { apiError } = require("../Utils/apiErrorResponse");
const bannerModel = require("../Model/banner.model");
const {uploadImageCloudinary, deleteCloudinariImage} = require("../Helpers/cloudinary")


// create banner controller
const createbanner = async(req, res)=>{
    try {
        const {title} = req.body;
        if (!title) {
            return res.status(401).json(new apiError(false, "banner title missing!!", 401, null))
        }
        if (!req.files) {
            return res.status(401).json(new apiError(false, "banner Image missing!!", 401, null))
        }
        const isAllreadyExist = await bannerModel.find({title : title});
        if (isAllreadyExist?.length) {
            return res.status(401).json(new apiError(false, "banner Image missing!!", 401, null))
        }
      
        const { secure_url }  = await uploadImageCloudinary(req.files?.image[0]?.path);
        // now save the banner infornation in database
        const banner = await new bannerModel({
            title: title,
            image: secure_url,
        }).save();
        if (!banner) {
            return res.status(401).json(new apiError(false, `banner not created or upload ${error}`, 401, null)) 
        }
        return res.status(200).json(new ApiResponse(true, "banner upload Successfull", 200, banner));
    } catch (error) {
        return res.status(501).json(new apiError(false, `error from create banner controller ${error}`, 501, null))
    }
}

// get all banner
const getAllBanner = async(req, res) =>{
    try {
        const banners = await bannerModel.find();
        if (!banners) {
            return res.status(401).json(new apiError(false, `banner not found ${error}`, 401, null))
        }
        bannerModel.findByIdAndUpdate({_id: ""}, {title: "mern", image: ""},
            {new: true}
        )

        return res.status(200).json(new ApiResponse(true, "banner found", 200, banners));

    } catch (error) {
        return res.status(501).json(new apiError(false, `error from get all banner controller ${error}`, 501, null))
    }
}


const updateBanner = async (req, res) => {
    try {
      const { bannerId, title } = req.body;
      
      if (!bannerId) {
        return res
          .status(400)
          .json(new apiError(false, "Banner ID is required", 400, null));
      }
  
      const banner = await bannerModel.findById(bannerId);
      if (!banner) {
        return res
          .status(404)
          .json(new apiError(false, "Banner not found", 404, null));
      }
  
      let updatedFields = {};
  
      if (title) {
        updatedFields.title = title;
      }
  
      if (req.files && req.files.image) {
        // Delete old image from Cloudinary
        const publicId = banner.image.split("/").pop().split(".")[0];
        await deleteCloudinariImage(publicId);
  
        // Upload new image
        const { secure_url } = await uploadImageCloudinary(
          req.files.image[0].path
        );
        updatedFields.image = secure_url;
      }
  
      // Update the banner in database
      const updatedBanner = await bannerModel.findByIdAndUpdate(
        bannerId,
        { $set: updatedFields },
        { new: true }
      );
  
      return res
        .status(200)
        .json(
          new ApiResponse(true, "Banner updated successfully", 200, updatedBanner)
        );
    } catch (error) {
      return res
        .status(500)
        .json(new apiError(false, `Error updating banner: ${error}`, 500, null));
    }
  };



module.exports = {createbanner, getAllBanner, updateBanner};