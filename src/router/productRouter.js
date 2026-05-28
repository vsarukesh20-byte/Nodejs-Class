const express = require("express")
const router = express.Router()
const productController = require("../controller/productController")

router.post("/create/product", productController.createProduct)
router.get("/get-product", productController.getProduct)

module.exports = router