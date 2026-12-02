import pool from "../../config/db";
import type { Role } from "../../types";
import AppError from "../../utils/appError";
import jwtHelpers from "../../utils/jwtHelpter";
import passwordHelpers from "../../utils/passwordHelpers";
import type { IUser } from "./auth.interface";

// USER REGISTRATION
const registration = async (payload: IUser) => {
    const { name, email, password, role } = payload
    const roles: Role[] = ['organizer', 'attendee']

    if (!name || !email || !password || (role && !roles.includes(role))) {
        throw new AppError(400, "validation failure")
    }

    const hashPassword = await passwordHelpers.generateHash(password)
    const userRole = role ?? 'attendee'

    try {
        const result = await pool.query(`
            INSERT INTO users(name, email, password, role)
            VALUES ($1, $2, $3, $4) RETURNING *
        `, [name, email, hashPassword, userRole])

        const { password: _, ...user } = result.rows[0]

        return user
    } catch (error) {

        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "23505"
        ) {
            throw new AppError(409, "email already registered")
        }

        throw error
    }
}

// USER LOGIN
const login = async ({ email, password }: { email: string, password: string }) => {
    if (!email || !password) {
        throw new AppError(400, "validation failure")
    }

    const result = await pool.query<IUser>(`SELECT id, name, email, password, role FROM users WHERE email = $1`, [email])

    const user = result.rows[0]

    if (!user) {
        throw new AppError(401, "invalid email or password")
    }

    const matched = await passwordHelpers.compareHash(password, user.password)
    if (!matched) {
        throw new AppError(401, "invalid email or password")
    }

    const token = jwtHelpers.generateToken({
        id: user.id,
        role: user.role
    })

    const { password: _, ...userInfo } = user

    return { token, userInfo }
}


const authService = { registration, login }
export default authService