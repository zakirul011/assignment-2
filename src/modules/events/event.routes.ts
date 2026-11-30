import { Router } from "express";
import authMiddleware from "../../middleware/auth.middleware";
import eventController from "./event.controller";

const router = Router()

router.post("/", authMiddleware.verifyTokenRoles('organizer'), eventController.createEvent)

router.get("/", eventController.getAllEvents)

router.get("/:id", eventController.getSingleEvent)

router.patch("/:id", authMiddleware.verifyTokenRoles('organizer'), eventController.verifyEventOwer, eventController.updateEvent)

router.delete("/:id", authMiddleware.verifyTokenRoles('organizer'), eventController.verifyEventOwer, eventController.deleteEvent)

const eventRoutes = router
export default eventRoutes