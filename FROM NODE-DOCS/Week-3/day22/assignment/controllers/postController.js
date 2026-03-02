import Post from "../model/postSchema.js";


// GET ALL USER POSTS >>
export const getAllPosts = async (req, res, next) => {
    try{
        const posts = await Post.find().populate("user", "name")
    return res.status(200).json({message:"User Posts", posts})
    }catch(err){
        next(err)
    }
}

// POST NEW POSTS >>
export const createPosts = async(req, res, next) => {
    try{
        const post = await Post.create(req.body)
        return res.status(201).json({message:"Post Created!", post})
    }catch(err){
        next(err)
    }
}

// GET ALL USER POSTS >>
export const getPostById = async (req, res, next) => {
    try{
        const post = await Post.findById(req.params.id)
        if(!post)return res.status(404).json({message:"User Not Found!"}) 
    return res.status(200).json({message:"User Posts", posts})
    }catch(err){
        next(err)
    }
}

// POST NEW POSTS >>
export const deletePostById = async (req, res, next) => {
    try{
        const post = await Post.findByIdAndDelete(req.params.id)
        if(!post)return res.status(404).json({message:"User Not Found!"})
        return res.status(200).json({message:"Post deleted!", post})
    }catch(err){
        next(err)
    }
}

