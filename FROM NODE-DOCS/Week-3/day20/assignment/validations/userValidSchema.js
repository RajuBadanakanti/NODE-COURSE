import Joi from "joi"

export const userValidation = Joi.object({
    name:Joi.string().trim().min(3).required(),
    age:Joi.number().integer().min(5).max(100).required(),
    email:Joi.string().trim().email({ tlds: { allow: false } }).required().messages({"string.email":"Email Should be @example.com"})
})