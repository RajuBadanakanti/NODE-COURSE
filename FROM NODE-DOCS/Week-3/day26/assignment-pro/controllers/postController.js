import Post from "../model/Post.js"
import AppError from "../utils/AppError.js"

// Get All Posts >>
export const getPosts = async (req, res, next) => {
    try{
        const posts = await Post.find({user:req.params.userId})
        res.status(200).json({
            message:"User related all posts",
            posts,
        })
    }catch(err){
        next(err)
    }
}

// Create a Posts >> 
export const createPost = async (req, res, next) => {
    try{
        const post = await Post.create({...req.body, user:req.params.userId})
        res.status(201).json({
            message:"post created",
            post
        })
    }catch(err){
        next(err)
    } 
}


// delete post by id >> 
export const deletePost = async (req, res, next) => {
    try{
        const post = await Post.findByIdAndDelete(req.params.id)
        if(!post)return next(new AppError("Post Not found", 404))

        res.status(200).json({
            message:"Post deleted!",
            post,
        })
    }catch(err){
        next(err)
    }
}
