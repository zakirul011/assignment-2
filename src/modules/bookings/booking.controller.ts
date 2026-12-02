import type { RequestHandler } from "express";
import bookingService from "./booking.service";
import sendResponse from "../../utils/sendResponse";
import AppError from "../../utils/appError";

const createBooking: RequestHandler = async (req, res) => {

    if (!req.user) {
        throw new AppError(401, "missing/invalid token")
    }

    const result = await bookingService.createBooking(req.user.id, req.body)

    return sendResponse(res, {
        statusCode: 201,
        message: "Tickets booked successfully",
        data: result
    })
}

const getUserBookings: RequestHandler = async (req, res) => {
    if (!req.user) {
        throw new AppError(401, "missing/invalid token")
    }

    const result = await bookingService.getUserBookings(req.user.id)

    return sendResponse(res, {
        statusCode: 200,
        message: "Bookings retrieved successfully",
        data: result
    })
}


const cancelBooking: RequestHandler = async (req, res) => {
    if (!req.user) {
        throw new AppError(401, "missing/invalid token")
    }

    const result = await bookingService.cancelBooking(req.params.id as string, req.user.id)

    return sendResponse(res, {
        statusCode: 200,
        message: "Booking cancelled successfully",
        data: result
    })
}

const bookingController = { createBooking, getUserBookings, cancelBooking }
export default bookingController