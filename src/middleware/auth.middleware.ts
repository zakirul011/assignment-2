import type { NextFunction, Request, RequestHandler, Response } from "express";
import type { JwtPayload } from "jsonwebtoken";
import type { Role } from "../types";
import AppError from "../utils/appError";
import jwtHelpers from "../utils/jwtHelpter";


const verifyToken: RequestHandler = (req, res, next) => {
    const token = req.headers.authorization

    if (!token) {
        throw new AppError(401, "missing/invalid token")
    }

    try {
        const decode = jwtHelpers.verifyToken(token)
        req.user = decode as JwtPayload
        next()
    } catch (error) {
        throw new AppError(401, "missing/invalid token")
    }
}

const authorizedRoles = (...roles: Role[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            throw new AppError(401, "missing/invalid token")
        }

        if (!roles.includes(req.user.role)) {
            if (roles[0] === "organizer" && roles.length === 1) {
                throw new AppError(403, "caller is not an organizer")
            } else {
                throw new AppError(403, "caller is not a user")
            }
        }

        next()
    }
}

const verifyTokenRoles = (...roles: Role[]) => {
    return [verifyToken, authorizedRoles(...roles)]
}


const authMiddleware = { verifyToken, authorizedRoles, verifyTokenRoles }
export default authMiddleware