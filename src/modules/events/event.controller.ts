import type { RequestHandler } from "express";
import AppError from "../../utils/appError";
import sendResponse from "../../utils/sendResponse";
import eventService from "./event.service";
import pool from "../../config/db";



const createEvent: RequestHandler = async (req, res) => {
    if (!req.user) {
        throw new AppError(401, "missing/invalid token")
    }

    const result = await eventService.createEvent(req.user.id, req.body);

    return sendResponse(res, {
        statusCode: 201,
        message: "Event created successfully",
        data: result
    })
}


const getAllEvents: RequestHandler = async (req, res) => {
    const result = await eventService.getAllEvents(req.query.search as string)

    return sendResponse(res, {
        statusCode: 200,
        message: "Events retrieved successfully",
        data: result
    })
}


const getSingleEvent: RequestHandler = async (req, res) => {
    const result = await eventService.getSingleEvent(req.params.id as string)

    return sendResponse(res, {
        statusCode: 200,
        message: "Events retrieved successfully",
        data: result
    })
}



const verifyEventOwer: RequestHandler = async (req, res, next) => {
    if (!req.user) {
        throw new AppError(401, "missing/invalid token")
    }

    const eventId = req.params.id
    const userId = req.user.id

    const result = await pool.query(`
            SELECT organizer_id FROM events WHERE id = $1
        `, [eventId])

    if (result.rowCount === 0) {
        throw new AppError(404, "event not found")
    }

    if (result.rows[0].organizer_id !== userId) {
        throw new AppError(403, "not the owner")
    }

    next()
}


const updateEvent: RequestHandler = async (req, res) => {
    const result = await eventService.updateEvent(req.params.id as string, req.body)

    return sendResponse(res, {
        statusCode: 200,
        message: "Event updated successfully",
        data: result
    })
}


const deleteEvent: RequestHandler = async (req, res) => {

    const result = await eventService.deleteEvent(req.params.id as string)

    return sendResponse(res, {
        statusCode: 200,
        message: "Event deleted successfully",
        data: result ?? null
    })
}


const eventController = {
    verifyEventOwer, createEvent, getAllEvents, getSingleEvent, updateEvent, deleteEvent
}
export default eventController