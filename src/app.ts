import express from "express";
import ErrorMiddleware from "./middleware/error.middleware";
import authRouter from "./modules/auth/auth.routes";
import eventRoutes from "./modules/events/event.routes";
import AppError from "./utils/appError";

const app = express()
app.use(express.json())


app.get("/", (req, res) => {
    res.status(200).json({
        "message": "This is root route"
    })
})



app.use("/api/v1/auth", authRouter)

app.use("/api/v1/events", eventRoutes)


app.use((req, res, next) => {
    throw new AppError(404, `Not found - ${req.method} ${req.originalUrl}`)
})

app.use(ErrorMiddleware)


export default app
