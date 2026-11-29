import app from "./app";
import pool, { initDB } from "./config/db";
import config from "./config/env";

const port = config.port

const startServer = async () => {
    try {
        app.listen(port, () => {
            console.log(`Server is listerning on port: ${port}.`);
        })

        const time = await pool.query(`SELECT NOW()`)
        console.log(`Database connected successfully on ${time.rows[0].now}`);


        await initDB()
        console.log("Database initialized");

    } catch (error) {
        console.log(`Faild to start the server`, error);
    }
}

startServer()