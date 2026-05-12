const express = require("express");
const app =express();
const AllRoutes = require("./src/Routes/API/index");
const cookieParser = require('cookie-parser');
const cors = require("cors");


// all middleware
app.use(cors(
    {
        origin: ["http://localhost:5173", "http://localhost:5174"],
        credentials: true,
    }
));
app.use(express.json());
app.use(cookieParser());
app.use("/static/image", express.static("./public/temp"))
app.use(AllRoutes);


// app.get("/api/v1/hi", (req, res) =>{
//     console.log("hello");
// })

module.exports = { app } 