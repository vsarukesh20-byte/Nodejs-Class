const productModel = require("../models/productModel")

const createProduct = async(body)=>{
    console.log(body,"product data");
    
    const data = await productModel.create(body)
    return data
}

module.exports = {
    createProduct
}