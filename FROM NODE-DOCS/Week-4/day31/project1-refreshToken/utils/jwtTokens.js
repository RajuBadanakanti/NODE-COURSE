import jwt from "jsonwebtoken"

// Access Token >>
export const signAccessToken = (id) => {
    return jwt.sign({id}, process.env.ACCESS_TOKEN, {expiresIn:"15m"})
}

// Access Token >>
export const signRefreshToken = (id) => {
    return jwt.sign({id}, process.env.REFRESH_TOKEN, {expiresIn:"15d"})
}

