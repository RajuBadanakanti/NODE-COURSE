import Joi from "joi";

export const userSchema = Joi.object({
    name: Joi.string().trim().min(3).required(),
    age: Joi.number().integer().min(18).required().messages({"number.min": "Age Must Be 18+"})
    // .messages({ "number.min": "Age must be 18 or older"})

})