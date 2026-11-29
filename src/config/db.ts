import { Pool } from "pg";
import config from "./env";

const pool = new Pool({ connectionString: config.connection_string })

const createTableQuery =`
    CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(25) CHECK (role IN ('attendee','organizer')) DEFAULT 'attendee',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
`

export const initDB = async () => {
    await pool.query(createTableQuery)
}

export default pool



