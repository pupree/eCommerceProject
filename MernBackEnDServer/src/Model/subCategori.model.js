const mongoose = require("mongoose");
const {Schema} = mongoose;

const subCategoriSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    categori: 
        {
            type: Schema.Types.ObjectId,
            ref: "categori",
        },
    product: [
         {
            type: Schema.Types.ObjectId,
            ref: "product",
        }, 
    ],       
},
{
    timestamps: true,
}
)

module.exports = mongoose.model("subCategori", subCategoriSchema)