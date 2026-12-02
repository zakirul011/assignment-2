import { Router } from "express";
import sendResponse from "../../utils/sendResponse";
import bookingController from "./booking.controller";
import authMiddleware from "../../middleware/auth.middleware";

const router = Router()


router.post('/', authMiddleware.verifyTokenRoles('organizer', 'attendee'), bookingController.createBooking)
router.get('/', authMiddleware.verifyToken, bookingController.getUserBookings)
router.patch('/:id/cancel', authMiddleware.verifyToken, bookingController.cancelBooking)


const bookingRoutes = router
export default bookingRoutes