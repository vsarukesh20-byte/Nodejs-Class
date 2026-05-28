const productModel = require("../models/productModel")

const createProduct = async(body)=>{
    console.log(body,"product data");
    
    const data = await productModel.create(body)
    return data
}
const getProducts = async()=>{
    const product = await productModel.find({})
    return product
}

module.exports = {
    createProduct,
    getProducts
}