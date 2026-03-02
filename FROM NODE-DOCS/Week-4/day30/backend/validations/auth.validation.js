import Joi from "joi"

// AUTHENTICAION VALIDATION >>
export const registerValidation = Joi.object({
    name:Joi.string().trim().min(3).max(30).required(),
    age:Joi.number().integer().min(5).max(100).required(),
    email:Joi.string().email().trim().lowercase().max(254).required(),
    password:Joi.string().min(6).max(64).required(),
    role:Joi.string().valid("admin", "user").default("user")
})

export const loginValidation = Joi.object({
    email:Joi.string().email().trim().lowercase().max(254).required(),
    password:Joi.string().min(6).max(64).required()
})
