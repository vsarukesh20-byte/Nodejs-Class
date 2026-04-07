const userService = require("../services/userService")

const createUser = async(req,res)=>{
    const userCreation = await userService.user(req.body)
    res.send(userCreation)
}

const getUserData = async(req,res)=>{
    console.log("controller - get");
    const user = await userService.getUser()
    res.send(user)
}

module.exports = {
    createUser,
    getUserData

}