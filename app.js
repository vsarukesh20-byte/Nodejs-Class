const express = require("express")
const db = require("./src/database/config")
const app = express()
const cors = require("cors")
const bodyparser = require("body-parser")
const userRouter = require("./src/router/userRouter")
const productRouter = require("./src/router/productRouter")
const wishlistRouter = require("./src/router/wishlistRouter")

app.use(cors())
app.use(bodyparser.json())
app.use("/user", userRouter)
app.use("/product",productRouter)
app.use("/wishlist", wishlistRouter)

db.on("open",()=>{
    app.listen(8080,()=>{
        console.log("Server is running on port 8080");
    })
})

db.on("error",()=>{
    console.log("Error - connecting to db");  
})




//  app.js   ->  router  -> controller  -> Service  -> model










// const http = require("http")
// const os = require("os")
// const fs = require("fs")
// const eventEmitter = require("events")
// const db = require("./src/database/config")








// const myEmitter = new eventEmitter()

// myEmitter.on("myEvents",()=>{
//   console.log("event is working");
// })

// myEmitter.on("myEvents",()=>{
//   console.log("event is working - 2nd time");
// })

// myEmitter.on("demoEvent",()=>{
//   console.log("event is working - demo event");
// })

// // myEmitter.removeListener("myEvents")

// myEmitter.removeAllListeners("myEvents")
// myEmitter.emit("myEvents")
// myEmitter.emit("demoEvent")






// fs.readFile("demo.txt",function(err,data){
//   if(err){
//     console.log(err);
//   }else{
//     console.log("msg: ", data.toString());
//   }
// })

// fs.mkdir("index.txt",function(err,data){
//   if(err){
//     console.log(err);
//   }else{
//     console.log("file created successfully");
    
//   }
// })

// fs.rmdir("index.txt", function(err){
//   if(err){
//     console.log("File doesn't exist");
//   }else{
//     console.log("File deleted successfully");
    
//   }
// })

// console.log(os.platform());
// console.log(os.arch());
// console.log(os.hostname());
// console.log(os.freemem())
// console.log(os.homedir())
// console.log(os.type());
// console.log(os.cpus());
// console.log(os.release());
// console.log(os.uptime());








// http.createServer(function(req,res){
//   res.write("hello")
//   res.end()
// })
// .listen(3000)