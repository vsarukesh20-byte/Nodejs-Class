const mongoose = require("mongoose")

const wishlistSchema = new mongoose.Schema(
    {
        productId:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "product" // optional but recommended
        },
        userId:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"user"
        }
    }
)

const wishlistModel = mongoose.model("wishlist",wishlistSchema)
module.exports = wishlistModel