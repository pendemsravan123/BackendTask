
import mysql from 'mysql2/promise'

export async function connectDB(){
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER,
            password: process.env.DB_PASS,
            database: process.env.DB_NAME || 'test'
        });

        console.log("DB Connected Successfully");
        return connection;
    } catch (err) {
        console.log("DB Connection Error:", err.message);
        throw err;
    }
}

export default connectDB;