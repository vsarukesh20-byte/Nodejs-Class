const wishlistModel = require("../models/wishlistModel")

const createWishlist = async(body)=>{
    const data = await wishlistModel.create(body)
    return data
}

module.exports = {
    createWishlist
}