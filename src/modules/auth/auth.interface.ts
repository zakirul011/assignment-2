type Role = "attendee" | "organizer"

export interface IUser {
    id: number,
    name: string,
    email: string,
    password: string,
    role: Role
}