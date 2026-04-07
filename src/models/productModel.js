
const mongoose = require("mongoose")

const productSchema = mongoose.Schema({
    productName:{
        type: String
    },
    price:{
        type: Number
    },
    model:{
        type: String
    },
    offer:{
        type: Number
    },
    color:{
        type: String
    },
    stock:{
        type: Number
    }
});

const productModel = mongoose.model("product",productSchema)
module.exports = productModel