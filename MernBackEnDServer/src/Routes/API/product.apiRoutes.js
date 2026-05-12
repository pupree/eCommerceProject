const express = require('express');
const _ = express.Router();
const {upload} = require("../../Middleware/multer.middlewear");
const {createProduct, getAllProduct, categoriWiseProduct, updateProductInfo, updateImage, singleProduct} = require("../../Controller/product.controller")

_.route("/product").post(upload.fields([{name: "image", maxCount: 10}]), createProduct)
.get(getAllProduct)
_.route("/categoriProduct/:categoriId").get(categoriWiseProduct);

_.route("/updateProduct/:id").put(updateProductInfo)
_.route("/updateimage/:id").put(upload.fields([{name: "image", maxCount: 10}])
, updateImage);
_.route("/singleproduct/:id").get(singleProduct)


module.exports = _;
