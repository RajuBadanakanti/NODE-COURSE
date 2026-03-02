import Posts from "../model/postSchema.js"

export const createPosts = async (req, res, next) => {
    try{
        const post = await Posts.create(req.body)
        return res.status(201).json({message:"New Post!", post})
    }catch(err){
        next(err)
    }
}

// User + Post Details .populate("user")>>
export const getAllPosts = async (req, res, next) => {
    try {
        const posts = await Posts.find().populate("user", "name")
        return res.status(200).json({message:"Your All Posts", posts})
    }catch(err){
        next(err)

    }

}

export const deleteUserPost = async (req, res, next) => {
    try{
        const post = await Posts.findByIdAndDelete(req.params.id)
        if(!post)return res.status(404).json({message:"Post Not Found!"})
    return res.status(200).json({message:"Your Post Deleted!", post})
    }catch(err){
        next(err)
    }
} 