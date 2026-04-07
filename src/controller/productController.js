const productService = require("../services/productService")

const createProduct = async(req,res)=>{
    const productData = await productService.createProduct(req.body)
    res.send(productData)
}

module.exports = {
    createProduct
}