const express = require("express")
const router = express.Router()
const wishlistController = require("../controller/wishlistController")

router.post("/create/wishlist",wishlistController.createWishlist)

module.exports = router