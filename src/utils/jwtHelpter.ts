
import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";
import config from "../config/env";


const generateToken = (payload: JwtPayload) => {
    const option = { expiresIn: config.jwt_expires_in }
    return jwt.sign(payload, config.jwt_secret as string, option as SignOptions)
}

const verifyToken = (token: string) => {
    return jwt.verify(token, config.jwt_secret as string)
}

const jwtHelpers = { generateToken, verifyToken }
export default jwtHelpers