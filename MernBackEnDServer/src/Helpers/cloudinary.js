const cloudinary = require("cloudinary").v2;
const fs =require("fs");

// Configuration
  cloudinary.config({ 
    cloud_name: process.env.CLOUD_NAME, 
    api_key: process.env.API_KEY, 
    api_secret: process.env.API_SECRET
});

const uploadImageCloudinary = async (filePath) =>{
    try {
         // Upload an image
     const uploadResult = await cloudinary.uploader
     .upload(filePath)
     .catch((error) => {
         console.log(error);
     });

  if(!uploadResult){
    console.log("Upload failed");
  }
  fs.unlinkSync(filePath)
   return uploadResult;
   
   
    } catch (error) {
        console.log('Error from Cloudinary image upload function', error);
        
    }
}

const deleteCloudinariImage = async (cloudinaryPath) =>{
  try {
    const deleteFile = await cloudinary.api
    .delete_resources([""], {
      type: "upload",
      resource_type: "image",
    })
    return deleteFile;
  } catch (error) {
    console.log('Error from Cloudinary image deleted function', error);
  }
}

module.exports = { uploadImageCloudinary, deleteCloudinariImage }