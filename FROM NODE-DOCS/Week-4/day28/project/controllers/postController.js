import Post from "../model/Posts.js";
import AppError from "../utils/AppError.js";

// GET ALL POSTS >>
export const getAllUserPosts = async (req, res, next) => {
    try{
        // Pagination >>
        const page = Math.max(Number(req.query.page) || 1, 1)
        const limit = Math.max(Number(req.query.limit) || 5, 1)
        const skip = (page - 1)*limit 

        // filter >> 
        const queryObj = {...req.query} 
        delete queryObj.page
        delete queryObj.limit

        // Sorting >> 
        const sortBy = req.query.sort || "createdAt" // post schema must be have timestamps:true
        delete queryObj.sort

        const posts = await Post.find({user:req.params.userId, ...queryObj}).populate({path:"user",select: "name role"})
        .select("-__v")
        .lean()
        .skip(skip) // pagination
        .limit(limit) // pagination
        .sort(sortBy) // sort 

        res.status(200).json({
            message:"User all Posts",
            results:posts.length,
            posts 
        })

    }catch(err){ 
        next(err) 
    } 
}

// CREATE USER-POST >> 
export const createUserPost = async (req, res, next) => {
        try{
            const post = await Post.create({...req.body, user:req.params.userId})
            res.status(201).json({
                message:"User Post created",
                post
            })
        }catch(err){
            next(err)
        }
}

// delete user posts >>> 
export const deleteUserPost = async (req, res, next) => {
    try{
        const post = await Post.findOneAndDelete({
            _id:req.params.id, // post id
            user:req.params.userId, // user Id
            }) 
            .select("title")

        if(!post)return next(new AppError("post is no more or not founded!", 404))

        res.status(200).json({
            message:"Post Deleted!",
            post

        })
    }catch(err){ 
        next(err)
    }
}