const wishlistService = require("../services/wishlistService")

const createWishlist = async(req,res)=>{
    const data = await wishlistService.createWishlist(req.body)
    res.send(data)

}

module.exports = {
    createWishlist
}