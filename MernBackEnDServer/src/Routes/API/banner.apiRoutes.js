const express = require("express");
const _ =express.Router();
const {upload} = require("../../Middleware/multer.middlewear");
const {createbanner, getAllBanner, updateBanner} = require("../../Controller/banner.controller")
 
_.route("/banner").post(upload.fields([{name: "image", maxCount: 1}]),
createbanner
).put(upload.fields([{name: "image", maxCount: 1}]),updateBanner)
.get(getAllBanner)


module.exports = _;