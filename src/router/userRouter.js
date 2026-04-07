const express = require("express")
const router = express.Router()
const userController = require("../controller/userController")

router.post("/create",userController.createUser)
router.get("/userData",userController.getUserData)
// router.put("/update/user",)

module.exports = router