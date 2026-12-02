import { Router } from "express";
import authController from "./auth.controller";
import pool from "../../config/db";
import sendResponse from "../../utils/sendResponse";

const router = Router()


router.post("/signup", authController.registration)
router.post("/login", authController.login)


const authRouter = router
export default authRouter