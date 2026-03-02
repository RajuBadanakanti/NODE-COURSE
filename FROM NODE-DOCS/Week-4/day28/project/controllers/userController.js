import User from "../model/User.js" 
import AppError from "../utils/AppError.js"

export const getAllUsers = async (req, res, next) => {  
        try{
            const page = Math.max(Number(req.query.page || 1), 1)
            const limit = Math.max(Number(req.query.limit || 10), 1)
            const skip = (page - 1) * limit

            const queryObject = {...req.query}// filter ex: age = 24
            delete queryObject.page  
            delete queryObject.limit

           /* Your User schema does NOT have a page, limit or sort field.
            MongoDB now tries to find:
            “Users whose sort field equals 'createdAt'”
            ➡️ No document matches
            ➡️ Result = [] */

// ------------------- ^^^ pagination ^^^ --------------------------------------------
            const sortBy = req.query.sort || "createdAt" // By defult ASC Order and DESC("-createdAt")
            delete queryObject.sort;
            
// ----------------- ^^^ SORTING (database level) ^^^---------------------------------------------
         /* const {email} = req.query 
            const user =  await User.findOne({email}) 
            index: await User.index({email:1}) (1 is ASC OR -1 DESC) */ 
// --------------------------------------------------------------------------------------------
            const users = await User.find(queryObject).select("name age role").populate("posts").lean()
            .skip(skip).limit(limit).sort(sortBy); // IMportent

        res.status(200).json({
            success:true, 
            msessage:"All Users",
            users
        }) 
        }catch(err){
            next(err) 
        }
}

export const createUser = async (req, res, next) => {
    try{
        const user = await User.create(req.body)
        res.status(201).json({
        success:true,
        message:"User Created successfully",
        user:{
            name:user.name
        }
 
    })
    }catch(err){
        next(err)   
    }
}

export const deleteUserById = async (req, res, next) => {
    try{
        const user = await User.findByIdAndDelete(req.params.id)
        if(!user)return next(new AppError("User Not Found!", 404))

        res.status(200).json({
            success:true,
            message:"User Deleted!",
            user:{
                name: user.name,
                age: user.age,
                role: user.role,
            }

        })

    }catch(err){
        next(err)
    }
}