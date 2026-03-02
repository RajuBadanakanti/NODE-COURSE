import Joi from "joi";

export const schemaValidate = Joi.object({
    name: Joi.string().trim().min(3).required(),
    age: Joi.number().integer().min(16).required(),
    email:Joi.string().trim().pattern(/^[a-zA-Z0-9._%+-]+@gmail\.com$/).required(),
    password:Joi.string().trim().min(6).required()
})