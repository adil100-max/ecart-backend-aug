//import wishlists
const wishlists=require('../models/whishlistSchema')
//logic for whish lists
 exports.addtoWishlist=async(req,res)=>{
    //get product details from request
    // req.body={
    //     id:'3',
    //     title:'d',
    //     price:4444,
    //     image:"j.jpg"
    // }
    //destructure req.body
    const {id,title,price,image}=req.body
    //logic
    try{
        const item= await wishlists.findOne({id})
        if(item){

            res.status(404).json("product already exists")
        }
        else{
            //add item to wishlist collection
            const newItem= new wishlists({id,title,price,image})
            //to store new item in wishlist colllection
            await newItem.save()
            //response send back to client
            res.status(200).json("product added to the wishlist")
            
        }

    }
    catch(error){
        req.status(404).json(error)
    }
 }
 //logic for view wishlist product
 exports.getWishlist=async(req,res)=>{
    try{
    
    const allWishlists=await wishlists.find()
    res.status(200).json(allWishlists)
    }
    catch(error){
        res.status(404).json(error)
    }
 }
 //delete wishlists product details
 exports.deleteWishlist=async(req,res)=>{
    //get id from the request
    const {id}=req.params
    //logic for delete wishlist details
    try{
        const removeWishlists= await wishlists.deleteOne({id})
        //get allwish list product after removing particular product details
        if(removeWishlists){
            const allitems=await wishlists.find()
            res.status(200).json(allitems)
        }
        res.status(200).json(removeWishlists)

    }
    catch(error){
        res.status(404).json(error)
    }

 }