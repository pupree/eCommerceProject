const express = require("express");
const _ = express.Router();
const { createSubCategori, getAllSubCategori, singleSubCategori, updateSubCategori, deleteSubCategori } = require("../../Controller/subcategori.controller");

_.route("/subCategori").post(createSubCategori).get(getAllSubCategori);
_.route("/subCategori/:name").get(singleSubCategori).put(updateSubCategori).delete(deleteSubCategori);

module.exports = _;  