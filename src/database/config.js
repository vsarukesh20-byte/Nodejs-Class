const mongoose = require("mongoose")

// mongodb+srv://sarukesh:sarukesh@cluster0.htteyhe.mongodb.net/?appName=Cluster0

// mongoose.createConnection("mongodb+srv://sarukesh:sarukesh@cluster0.htteyhe.mongodb.net/?appName=Cluster0")

// mongoose.connect("mongodb+srv://sarukesh:sarukesh@cluster0.htteyhe.mongodb.net/?appName=Cluster0")


mongoose.connect("mongodb://localhost:27017/mernstack-RGCET")
.then(()=>{
    console.log("database connected!!!!");
})
.catch((error)=>{
    console.log(error,"Error while connecting to DB");
})

module.exports = mongoose.connection




