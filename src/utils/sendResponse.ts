import type { Response } from "express";


interface IResponse<T> {
    statusCode: number,
    message: string,
    data?: T,
    error?: unknown
}


const sendResponse = <T>(res: Response, responseData: IResponse<T>) => {
    const { statusCode, message, data, error } = responseData

    res.status(statusCode).json({
        success: statusCode < 400,
        message,
        data,
        error
    })
}

export default sendResponse