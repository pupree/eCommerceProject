const express = require("express");
const _ = express.Router();
const userRoutes = require("./user.apiRoutes");
const categoriRoutes = require("./categori.apiRoutes");
const subCategoriRoutes = require("./subCategori.apiRoutes");
const productRoutes = require("./product.apiRoutes");
const bannerRoutes = require("./banner.apiRoutes");
const cartRoutes = require("./cart.ApiRouts");
const orderRoutes = require("./order.apiRoutes");
const paymentRoutes = require("./payment.apiRoutes")




_.use("/api/v1", userRoutes);
_.use("/api/v1", categoriRoutes);
_.use("/api/v1", subCategoriRoutes);
_.use("/api/v1", productRoutes);
_.use("/api/v1", bannerRoutes); 
_.use("/api/v1", cartRoutes);
_.use("/api/v1", orderRoutes);
_.use("/api/v1", paymentRoutes);
 

// _.get("/api/v1/hi", (req, res)=>{
//     res.send("hi")
// });

_.use("*", (req, res)=>{
    res.send("your route is invalid")
})

module.exports = _; 