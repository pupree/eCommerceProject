const express = require("express");
const _ = express.Router();
const {categoriController, gerAllCategori, deleteCategori, getSingleCategori} = require("../../Controller/categori.controller");

const { upload } =require("../../Middleware/multer.middlewear");

_.route('/categori').post(upload.fields([{name: "image", maxCount: 1}]), categoriController)
.get(gerAllCategori);

_.route("/categori/:id").delete(deleteCategori).get(getSingleCategori);



module.exports = _;