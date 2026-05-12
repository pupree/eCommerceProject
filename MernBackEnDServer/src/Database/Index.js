
const mongoose =require("mongoose");

// const connectionUrl =`mongodb+srv://gulshanpupry:72qxeWOyxnfOAfjs@cluster0.hubiy.mongodb.net/esMern2307database`;

const dbConnection = async () =>{
    try {
        const dataBaseInstance = await mongoose.connect(connectionUrl);
        if (dataBaseInstance) {
            console.log("database connect");     
        }
    } catch (error) {
        console.log("database connection error", error);
    }
   
}

module.exports = {dbConnection}