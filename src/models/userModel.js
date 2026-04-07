const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name:{
        type: String
    },
    mobile:{
        type: Number
    },
    age:{
        type: Number
    },
    email:{
        type: String
    }
})

const userModel = mongoose.model("user",userSchema)
module.exports = userModel;


