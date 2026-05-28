const userService = require("../services/userService")

const createUser = async(req,res)=>{
    const userCreation = await userService.user(req.body)
    res.send(userCreation)
}

const getUserData = async(req,res)=>{
    // console.log("controller - get");
    // const user = await userService.getUser()
    // res.send(user)
    try{
        const user = await userService.getUser()
        // res.send(user)
        res.status(200).send({ message:"User data retrived successfully!!!!", userData: user, success:true})
    }catch(error){
        res.status(500).send({ message:"Internal server error", success: false})

    }
}

const getSpecificUser = async(req,res)=>{
    const data = await userService.getSpecificUserData(req.params.id);
    res.send(data)
}


const deleteUser = async(req,res)=>{
    const userdata = await userService.deleteUserData(req.params.id);
    res.send(userdata)

}

const updateUser = async(req,res)=>{
    const data = await userService.updateUserData(req.params.id, req.body)
    res.send(data)

}


const login = async(req,res)=>{
    const data = await userService.login( req.body)
    res.send(data)

}


const getUserWishlistData = async(req,res)=>{
    const data = await userService.getUserWishlistData(req.params.id)
    res.send(data)

}
module.exports = {
    createUser,
    getUserData,
    getSpecificUser,
    deleteUser,
    updateUser,
    login,
    getUserWishlistData

}