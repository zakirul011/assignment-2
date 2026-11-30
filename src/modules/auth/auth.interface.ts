import type { Role } from "../../types";

export interface IUser {
    id: number,
    name: string,
    email: string,
    password: string,
    role: Role
}