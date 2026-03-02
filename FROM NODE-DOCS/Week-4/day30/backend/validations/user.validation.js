import Joi from "joi"

// USER VALIDATIONS >>
// pagination + filter  
export const getUsersQueryValidation = Joi.object({
    page:Joi.number().integer().min(1).default(1),
    limit:Joi.number().integer().min(1).max(100).default(10),
    sort:Joi.string().valid("createdAt", "name", "age"),
})

export const updateUserValidation = Joi.object({
    name:Joi.string().trim().min(3).max(30),
    age:Joi.number().integer().min(5).max(100),
    email:Joi.string().email().trim().lowercase().max(254),
    password:Joi.string().min(6).max(64),
    role:Joi.string().valid("admin", "user")
}).min(1) // avoiding a empty

