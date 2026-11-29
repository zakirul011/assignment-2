import type { RequestHandler } from "express";
import AppError from "../../utils/appError";
import sendResponse from "../../utils/sendResponse";
import authService from "./auth.service";

const registration: RequestHandler = async (req, res) => {
    const result = await authService.registration(req.body)

    return sendResponse(res, {
        statusCode: 201,
        message: "User registered successfully",
        data: result
    })
}

const login: RequestHandler = async (req, res) => {
    const result = await authService.login(req.body)

    return sendResponse(res, {
        statusCode: 200,
        message: "Login successful",
        data: result
    })
}


const authController = { registration, login }
export default authController