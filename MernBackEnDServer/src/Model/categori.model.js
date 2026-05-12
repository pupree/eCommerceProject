const mongoose = require("mongoose");
const {Schema, Types} = mongoose;

const categoriSchema = new Schema({
    name:{
        type: String,
        required: true,
        trim: true,
    },
    
    image: {
        type: String,
        required: true,
        trim: true,
    },
    subcategori:[{
        type: Types.ObjectId,
        ref: "subcategori",
    },
],
    product:[
    {
        type: Types.ObjectId,
        ref: "product"
    }
]
},
{
    timestamps: true,
}
)
module.exports = mongoose.model("categori", categoriSchema)