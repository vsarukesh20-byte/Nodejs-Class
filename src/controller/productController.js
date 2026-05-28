const productService = require("../services/productService")

const createProduct = async(req,res)=>{
    const productData = await productService.createProduct(req.body)
    res.send(productData)
}

const getProduct = async(req,res)=>{
    const getAllProducts = await productService.getProducts()
    res.send(getAllProducts)
}

module.exports = {
    createProduct,
    getProduct
}