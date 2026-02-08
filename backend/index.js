import express from "express";
import { Pool } from "pg";
const app = express();
const PORT = process.env.PORT || 3000;

// PostgreSQL connection pool
const pool = new Pool({
  user: "postgres" || process.env.DB_USER,
  host: "databse" || process.env.DB_HOST,
  database: "postgres" || process.env.DB_NAME,
  password: "postgres" || process.env.DB_PASSWORD,
  port: 5432,
});


app.get("/", async (req, res) => {
    res.send("Hello World!");
});

app.get("/db", async (req, res) => {
    try {
        const client = await pool.connect();
        const result = await client.query("SELECT version()");
        res.json(result.rows[0]);
        client.release();
    } catch (err) {
        console.error(err);
        res.status(500).send("Error connecting to database");
    }
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})