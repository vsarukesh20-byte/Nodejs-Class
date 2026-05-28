const express = require("express")
const router = express.Router()
const userController = require("../controller/userController")

router.post("/create",userController.createUser)
router.get("/userData",userController.getUserData)
router.get("/getSpecific/user/:id",userController.getSpecificUser)
router.delete("/delete/user/:id",userController.deleteUser)
router.put("/update/user/:id",userController.updateUser)


// login
router.post("/login",userController.login)

// get user with wishlist data
router.get("/get/user/wishlist/:id",userController.getUserWishlistData)

module.exports = router