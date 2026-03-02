import Joi from "joi"

// USER-POST VALIDATIONS >>
// pagination + filter  
export const getUserPostQueryValidation = Joi.object({
    page:Joi.number().integer().min(1).default(1),
    limit:Joi.number().integer().min(1).max(100).default(10),
    sort:Joi.string().valid("createdAt", "name", "age"),
})

// post-CREATE
export const postCreateValidation = Joi.object({
    title:Joi.string().trim().min(1).max(600).required(),
    content:Joi.string().max(10000) 
}) 

// UPDATE validations 
export const postUpdateValidation = Joi.object({
    title:Joi.string().trim().min(1).max(600),
    content:Joi.string().allow(null).optional()
}).min(1)