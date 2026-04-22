const userModel = require("../models/userModel")
const jwt = require("jsonwebtoken")
const mongoose = require("mongoose")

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

const getSpecificUserData = async(userId)=>{
    console.log(userId);
    console.log(typeof userId);
    

    const result = await userModel.aggregate([
        {
            $match: { _id : new mongoose.Types.ObjectId(userId)}
        }
    ])

    return result
    // console.log(userId,"userId")
    // const userData = await userModel.findById({_id: userId})
    // return userData

}

const deleteUserData = async(id)=>{
    const data = await userModel.findByIdAndDelete({_id: id})
    return data

}

const updateUserData = async(id,updateBody)=>{
    const data = await userModel.findByIdAndUpdate({_id: id},updateBody,{new:true})
    return data

}


// const login = async(body)=>{
//     const{ email, password} = body

//     const checkEmail = await userModel.findOne({email:email })
//     if(checkEmail){
//         const checkPassword = await userModel.findOne({password:password})
//         console.log("Login successfull")

//         const token = jwt.sign(
//             { _id:checkEmail._id , email: checkEmail.email},
//             "XH1KSP_VDM",
//             {expiresIn: "12hr"}
//         )
//         console.log(token,"Token")
//         return { message: "Login successful", token:token , success: true}

        
//     }else{
//         console.log("User not found with this email")
//         return "User not found with this email"
//     }
    
// }


const login = async(body)=>{
    const {email, password} = body

    const checkEmail = await userModel.findOne({email:email })

    if(!checkEmail){
        return { message:"User not found", success: false}
    }

    if(checkEmail){
        const checkPassword = await userModel.findOne({password:password})
        console.log("Login successfull")

        const token = jwt.sign(
            { _id:checkEmail._id , email: checkEmail.email},
            "XH1KSP_VDM",
            {expiresIn: "12hr"}
        )
        console.log(token,"Token")
        return { message: "Login successful", token:token , success: true}
    }
}
module.exports = {
    user,
    getUser,
    getSpecificUserData,
    deleteUserData,
    updateUserData,
    login
}