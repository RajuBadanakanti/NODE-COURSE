import Joi from "joi"

const userValidSchema = Joi.object({
    name:Joi.string().trim().min(3).required(),
    age:Joi.number().integer().min(5).max(100).required().messages({
      "number.base": "Age must be a number",
      "number.min": "Age must be at least 5",
      "number.max": "Age must be at most 100", 
      "any.required": "Age is required"
    }),
    email:Joi.string().email().lowercase().trim().required(), // email need more effective 
    password:Joi.string().min(6).required(),
    role:Joi.string().valid("user", "admin").default("user").required()
})

export default userValidSchema 