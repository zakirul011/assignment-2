import pool from "../../config/db";
import AppError from "../../utils/appError";


const createBooking = async (attendee_id: number, payload: { event_id: number, tickets_booked: number }) => {
    const { event_id, tickets_booked } = payload


    if (!event_id || !tickets_booked) {
        throw new AppError(400, "validation failure")
    }

    const eventResult = await pool.query(`
            SELECT date, available_seats, price, organizer_id
            FROM events
            WHERE id = $1
        `, [event_id])

    if (eventResult.rows.length === 0) {
        throw new AppError(404, "event not found")
    }

    const { date, available_seats, price, organizer_id } = eventResult.rows[0]

    if (organizer_id === attendee_id) {
        throw new AppError(403, "organizers cannot book their own events")
    }

    if (date < new Date()) {
        throw new AppError(400, "event already passed")
    }

    if (available_seats < tickets_booked) {
        throw new AppError(400, "Sold Out / Insufficient seats for this event")
    }

    const total_price = price * tickets_booked

    const result = await pool.query(`
            INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status)
            VALUES ($1, $2, $3, $4, 'confirmed')
            RETURNING *
        `, [event_id, attendee_id, tickets_booked, total_price])

    const eventUpdate = await pool.query(`
            UPDATE events
            SET available_seats = $1
            WHERE id = $2
        `, [available_seats - tickets_booked, event_id])

    if (eventUpdate.rowCount === 0) {
        throw new AppError(500, "something went wrong")
    }

    return result.rows[0]
}

const getUserBookings = async (user_id: number) => {
    const result = await pool.query(`
            SELECT 
                b.id,
                json_build_object(
                    'id', e.id,
                    'title', e.title,
                    'date', e.date,
                    'location', e.location
                ) as event,
                b.tickets_booked,
                b.total_price,
                b.status,
                b.created_at
            FROM bookings b
            JOIN events e
            ON event_id = e.id
            WHERE attendee_id = $1
            ORDER BY created_at DESC
        `, [user_id])

    return result.rows
}

const cancelBooking = async (id: string, user_id: number) => {
    // `pool the booking to cancel
    const bookingResult = await pool.query(`
            SELECT * FROM bookings
            WHERE id = $1
        `, [id])

    // `check if the booking exist
    if (bookingResult.rows.length === 0) {
        throw new AppError(404, "booking not found")
    }

    const booking = bookingResult.rows[0]

    // `check if the booking creator is the user
    if (booking.attendee_id !== user_id) {
        throw new AppError(403, "booking belongs to another user")
    }

    // check if the already canceled
    if (booking.status === 'cancelled') {
        throw new AppError(409, "already cancelled")
    }

    // pool the event related to the booking
    const eventResult = await pool.query(`
            SELECT * FROM events
            WHERE id = $1
        `, [booking.event_id])

    const event = eventResult.rows[0]

    // check if the event already passed
    if (event.date < new Date()) {
        throw new AppError(400, "invalid id / event already passed")
    }

    // update the booking status cancel
    const bookingUpdate = await pool.query(`
            UPDATE bookings
            SET 
                status = 'cancelled',
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $1
            RETURNING *
        `, [id])

    // back the ticket booked to available to that event
    await pool.query(`
            UPDATE events
            SET 
                available_seats = available_seats + $2,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $1
        `, [booking.event_id, booking.tickets_booked])

    return bookingUpdate.rows[0]
}


const bookingService = { createBooking, getUserBookings, cancelBooking }
export default bookingService