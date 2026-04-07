const userModel = require("../models/userModel")
const user = async(user)=>{
    console.log(user);
    const userData = await userModel.create(user)
    return userData

}

const getUser = async()=>{
    console.log("service - get user");
    const allUserData = await userModel.find()
    return allUserData
}
module.exports = {
    user,
    getUser
}