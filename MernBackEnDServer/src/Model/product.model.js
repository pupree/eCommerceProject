const mongoose = require("mongoose");
const {Schema} = mongoose;

const productSchema = new Schema({
    name: {
        type: String,
        trim : true,
        required: true
    },
    description: {
        type: String,
        trim : true,
        required: true
    },
    rating: {
        type: Number,
        max: 5, 
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    stock: {
        type: Number,
        required: true
    },
    reviews: [
        {
            type: String,
            trim : true,
        }
    ],
    categori:{
        type: Schema.Types.ObjectId,
        ref:"categori",
        required: true,
    },
    subCategori:{
         type: Schema.Types.ObjectId,
        ref:"subCategori",
        required: true,
    },
    image:{
        type: String,
        required : true,
    }
});

module.exports = mongoose.model("product", productSchema)