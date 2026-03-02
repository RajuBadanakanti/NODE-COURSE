import Post from "../model/Post.js"
import AppError from "../utils/AppError.js"
import mongoose from "mongoose"

// USER POSTS >>
export const getUserPosts = async (req, res, next) => {
    try{
        const page = Math.max(Number(req.query.page || 1), 1)
        const limit = Math.max(Number(req.query.limit || 10), 1)
        const skip = (page - 1)*limit

        // filter >> 
        const queryObj = {...req.query}
        delete queryObj.page 
        delete queryObj.limit 


        const allowSortFields = ["createdAt", "title"]
        const sortBy = allowSortFields.includes(req.query.sort) ? req.query.sort : "createdAt"
        delete queryObj.sort 
// ------------------------------------------------------------------------------------------
        const userId = req.user.id // important >> 

        if(!mongoose.Types.ObjectId.isValid(userId)){
            return next(new AppError("Invalid User", 400))
        } 

        const posts = await Post.find({user:userId, ...queryObj})
        .populate({path:"user", select:"name"})
        .select("-__v")
        .skip(skip)
        .limit(limit)
        .sort(sortBy)
        .lean() // important >>
       
        res.status(200).json({
            success:true,
            message:"User all posts",
            results:posts.length, 
            posts   
        })
    }catch(err){
        next(err)
    }
}

// USER POST CREATE >>
export const createUserPost = async(req, res, next) => {
    try{
        const userId = req.user.id  // important >> 
        const {title, content} = req.body

        if(!mongoose.Types.ObjectId.isValid(userId)){
            return next(new AppError("Invalid User!", 400))
        }
        if(!title || !content){
            return next(new AppError("title, content is required!", 400))
        }

        const post = await Post.create({
            user:userId,
            title,
            content
        }) // important >>

        res.status(201).json({
            success:true,
            message:"User Post created",
            post
        })
    }catch(err){
        next(err)
    }
}

// USER POSTS UPDATE BY ID >>
export const updateUserPost = async(req, res, next) => {
    try{

        const updatePostDetails = {
            title:req.body.title,
            content:req.body.content
        }

        const userId = req.user.id // << user ID 
        const {id} = req.params // imp 

        if(!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(id)){
            return next(new AppError("Invalid User", 400))
        }

        // findOne obsreve it >>
        const post = await Post.findOneAndUpdate(
            { _id:id, user:userId,},
            {$set: updatePostDetails}, //imp 
            {new:true, runValidators:true}
        ) // v important >>

        if(!post)return next(new AppError("post not found", 400))

        res.status(200).json({
            success:true,
            message:"post updated!",
            post
        })

    }catch(err){
        next(err)
    }
}

// USER GET SINGLE POST >>
export const getUserPostById = async(req, res, next) => {
    try{
        const userId = req.user.id // << user ID
        const {id} = req.params // post Id

        if(!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(id)){
            return next(new AppError("Invalid User Post", 400))
        }

        const post =  await Post.findOne({user:userId, _id:id}).populate({path:"user", select:"name role"}).lean()
        if(!post)return next(new AppError("Post not found!", 404))

            res.status(200).json({
                success:true,
                message:"User Post By Id",
                post
            })
    }catch(err){
        next(err)
    }
}

// USER POST DELETE  >>
export const deleteUserPost = async (req, res, next) => {
  try {
    const userId = req.user.id // << user Id
    const { id } = req.params // << post Id

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new AppError("Invalid post id", 400))
    }

    const post = await Post.findOneAndDelete({_id:id, user:userId}).populate({path:"user", select:"name"}).select("title content")

    if (!post) {
      return next(new AppError("Post not found", 404))
    }

    res.status(200).json({
      success: true,
      message: "Post deleted successfully",
      post
    })
  } catch (err) {
    next(err)
  }
}
