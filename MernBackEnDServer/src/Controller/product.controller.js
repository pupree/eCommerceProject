const { ApiResponse } = require("../Utils/apiResponse");
const { apiError } = require("../Utils/apiErrorResponse");
const productModel = require("../Model/product.model");
const categoriModel = require("../Model/categori.model");
const subCategoriModel = require("../Model/subCategori.model")
const {uploadImageCloudinary} = require("../Helpers/cloudinary")


// upload or create product
const createProduct = async (req, res) =>{ 
    try {
        const {name, description, rating, price, stock, categori, subCategori} =req.body;
        if(!name || !description || !rating || !price || !stock || !categori || !subCategori){
            return res.status(401).json(new apiError(false, `Product Information Missing`, 401, null))
        }
        if (!req.files) {
            return res.status(401).json(new apiError(false, `Product Information Missing`, 401, null))
        }
     
        // Check Product is already exits in database
        const isExist = await productModel.find({name: name});
        if (isExist?.length) {
            return res.status(401).json(new apiError(false, `${name} Product already exists`, 401, null))
        }
        // Now upload the image on cloudinary
        let cloudinaryImage = [];
        for (let image of req.files?.image) {
           const {url} = await uploadImageCloudinary(image.path);
           cloudinaryImage.push(url)
        }
        const saveData = await productModel.create({
            name, description, rating, price, stock, categori, subCategori, image: cloudinaryImage
        })
        if(saveData){
            const searchCategori = await categoriModel.findById(categori);
            searchCategori.product.push(saveData._id);
            await searchCategori.save();
            // now save the product into subCategori
            const findsubCategori = await subCategoriModel.findById(subCategori);
            findsubCategori.product.push(saveData._id);
            await findsubCategori.save();

          
            return res.status(200).json(new ApiResponse(false, `${name} Create Successfully`, 200, saveData))
        }
        return res.status(401).json(new apiError(false, `${name} Product Upload failed!!`, 401, null))
        // Now save the product information in database
    
    } catch (error) {
        return res.status(501).json(new apiError(false, `Product create controller error ${error}`, 501, null))
    }
}

// get all product
 const getAllProduct = async (req, res) =>{
    try {
       const allProduct = await productModel.find({}).populate({
        path: "categori",
        select: "-subCategori -product -createdAT"
       }).populate({
        path: "subCategori",
        select: "-categori -createdAT -updatedAT"
       })
       if(!allProduct){
        return res.status(401).json(new apiError(false, `Product not found!!`, 401, null))
       }
       return res.status(200).json(new ApiResponse(false, `All Product retrive Successfully`, 200, allProduct));
    } catch (error) {
        return res.status(501).json(new apiError(false, `get product controller error ${error}`, 501, null))
    }
 }

// Categori wise filter product
const categoriWiseProduct = async (req, res) =>{
 
    try {
        const {categoriId} = req.params;
        const categoriProduct =await productModel.find({_categori: categoriId})
        .select("-categori -subCategori")
        // .populate({
        //     path: "categori",
        //     select: "-subCategori -product -createdAT"
        //    }).populate({
        //     path: "subCategori",
        //     select: "-categori -createdAT -updatedAT"
        //    })
        if(!categoriProduct){
            return res.status(501).json(new apiError(false, `categori wise product not found`, 501, null))
        }
        return res.status(200).json(new ApiResponse(false, `All Product retrive Successfully`, 200, categoriProduct));
    } catch (error) {
        return res.status(501).json(new apiError(false, `categori wise controller error ${error}`, 501, null))
    }
}

// const update product
const updateProductInfo = async (req, res) =>{
    try {
        const {id} = req.params;
        if (req.body.cateori) {
            const findProduct = await productModel.findById(id);
            const findCategori = await categoriModel.findById(productModel.find.categori)
            findCategori.product.pull(findProduct._id);
            await findCategori.save();
         // now update the categori product
            const updateCategori = await categoriModel.findById(req.body.categori);
            updateCategori.product.push(findProduct._id);
            await updateCategori.save();
        }
        
        const product = await productModel.findByIdAndUpdate(id, {...req.body}, {new: true})
        if (!product) {
            return res.status(401).json(new apiError(false, `update product info failed ${error}`, 401, null))
        }
        return res.status(200).json(new ApiResponse(false, `All Product retrive Successfully`, 200, product));
    } catch (error) {
        return res.status(501).json(new apiError(false, `update product controller error ${error}`, 501, null))
    }
}

// update image
const updateImage = async (req, res) => {
    try {
        const {id} = req.params;
    
        if (req.files) {
            return res.status(401).json(new apiError(false, `Image information missing`, 401, null))
        }
        const product = await productModel.findById(id);
        if (!product) {
            return res.status(501).json(new apiError(false, `Product not Found`, 501, null))
        }
        if (!req.body.imageUrl) {
            return res.status(501).json(new apiError(false, `Image Link missing`, 501, null))
        }
        for (let image of req.body.imageUrl) {
            const item = image.split("/");
            const lastItem = item[item.length-1];
            const actualCloudinaryUrl = lastItem.split('.')[0];   
           await deleteCloudinariImage(actualCloudinaryUrl)
        }
        // now delete the image url in database
        product.image.pull(...req.body.imageUrl);
        await product.save();

        // now upload the new image
        let cloudinaryImage = [];
         for (let image of req.files.image) {
         const {url} = await uploadImageCloudinary(image.path)
         cloudinaryImage.push(url);
         }

        // now update the image in database
        product.image.push(...cloudinaryImage);
        await product.save();
        return res.status(200).json(new ApiResponse(false, "product Image Updated Successfull", 200, product))
    } catch (error) {
        return res.status(501).json(new apiError(false, `Image update controller error ${error}`, 501, null))
    }
}

// single product controller
const singleProduct = async (req, res) =>{
    try {
        const {id} = req.params;
        const product = await productModel.findById(id).populate({
            path:"categori", 
            select: "-createdAt -updatedAt",
            populate:{
                path: "product"
            },
        });
        if (!product) {
            return res.status(501).json(new apiError(false, `Single Product controller error ${error}`, 501, null))
        }
       return res.status(200).json(new ApiResponse(false, "Single Product Found"), 200, product);
    } catch (error) {
        return res.status(501).json(new apiError(false, `Single Product controller error ${error}`, 501, null))
    }
}

module.exports = {createProduct, getAllProduct, categoriWiseProduct, updateProductInfo, updateImage, singleProduct}






