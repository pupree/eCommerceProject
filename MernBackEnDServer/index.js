const {dbConnection} = require("./src/Database/Index");
const {app} = require("./app");
require('dotenv').config();
// console.log(process.env.APP_PASSWORD);


dbConnection().then(() =>{
    app.listen(process.env.PORT || 5000, ()=>{
        console.log("server is running on port 4000");
    })
});