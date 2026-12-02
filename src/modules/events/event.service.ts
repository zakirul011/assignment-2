import type { RequestHandler } from "express";
import pool from "../../config/db";
import AppError from "../../utils/appError";
import type { IEvent } from "./event.interface";




const createEvent = async (id: number, payload: IEvent) => {
    const { title, description, category, date, location, total_seats, price } = payload

    if (
        !title ||
        !description ||
        !category ||
        !date ||
        !location ||
        !total_seats ||
        price == null
    ) {
        throw new AppError(400, "validation failure")
    }

    const result = await pool.query(`
            INSERT INTO events(title, description, category, date, location, total_seats, available_seats, price, organizer_id)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
        `, [title, description, category, date, location, total_seats, total_seats, price, id])


    return result.rows[0]
}


const getAllEvents = async (search: string) => {

    let query = `SELECT * FROM events ORDER BY created_at DESC`
    let params = []

    if (search) {
        query = `
            SELECT * FROM events
            WHERE title ILIKE $1 OR description ILIKE $1
            ORDER BY created_at DESC
        `
        params.push(`%${search}%`)
    }


    const result = await pool.query(query, params)

    return result.rows
}


const getSingleEvent = async (id: string) => {
    if (!Number.isInteger(Number(id)) || Number(id) < 0) {
        throw new AppError(400, "invalid id")
    }

    const result = await pool.query(`
            SELECT 
                e.id, 
                e.title, 
                e.description,
                e.category, 
                e.date, 
                e.location, 
                e.total_seats, 
                e.available_seats, 
                e.price, 
                e.organizer_id, 
                json_build_object(
                    'id', u.id,
                    'name', u.name,
                    'email', u.email
                ) as organizer,
                e.created_at, 
                e.updated_at
            FROM events e
            JOIN users u
            ON u.id = e.organizer_id
            WHERE e.id = $1
        `, [id])

    if (result.rowCount === 0) {
        throw new AppError(404, "event not found")
    }

    return result.rows[0]
}


const updateEvent = async (id: string, payload: Partial<IEvent>) => {
    const { title, description, category, date, location, total_seats, price } = payload

    if (
        !title &&
        !description &&
        !category &&
        !date &&
        !location &&
        (!total_seats || Number(total_seats) < 0) &&
        price == null
    ) {
        throw new AppError(400, "validation failure / empty body")
    }

    const bookings = await pool.query(`
            SELECT SUM(tickets_booked)
            FROM bookings
            WHERE status = 'confirmed' AND
            event_id = $1
        `, [id])

    const sold = bookings.rows[0].sum ?? 0

    if (sold < 0) {
        throw new AppError(400, "total_seats below tickets sold")
    }

    const available_seats = total_seats && total_seats - sold

    const result = await pool.query(`
            UPDATE events
            SET 
                title = COALESCE($1, title),
                description = COALESCE($2, description),
                category = COALESCE($3, category),
                date = COALESCE($4, date),
                location = COALESCE($5, location),
                total_seats = COALESCE($6, total_seats),
                available_seats = COALESCE($7, available_seats),
                price = COALESCE($8, price),
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $9
            RETURNING *
        `, [title, description, category, date, location, total_seats, available_seats, price, id])


    if (result.rowCount === 0) {
        throw new AppError(404, "event not found")
    }

    return result.rows[0]
}


const deleteEvent = async (id: string) => {

    const bookings = await pool.query(`
            SELECT * FROM bookings
            WHERE event_id = $1 AND status = 'confirmed' 
            LIMIT 1
        `, [id])

    if (bookings.rows.length > 0) {
        throw new AppError(400, "event has confirmed bookings")
    }


    const result = await pool.query(`
            DELETE FROM events WHERE id = $1
        `, [id])


    if (result.rowCount === 0) {
        throw new AppError(404, "event not found")
    }


    return result.rows[0]
}

const eventService = { createEvent, getAllEvents, getSingleEvent, updateEvent, deleteEvent }
export default eventService