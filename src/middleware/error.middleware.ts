import type { NextFunction, Request, Response } from "express";
import AppError from "../utils/appError";
import sendResponse from "../utils/sendResponse";

const ErrorMiddleware = (err: any, req: Request, res: Response, next: NextFunction) => {

    const statusCode = err instanceof AppError ? err.statusCode : 500
    const message = err instanceof Error ? err.message : "Internal Server Error"

    if (!(err instanceof AppError)) {
        console.log(err);
    }

    return sendResponse(res, {
        statusCode,
        message
    })
}


export default ErrorMiddleware