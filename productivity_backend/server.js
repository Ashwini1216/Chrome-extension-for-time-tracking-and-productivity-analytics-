require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const { Pool } = require("pg");

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});


/* TEST DB CONNECTION */
pool.connect()
  .then(() => console.log("✅ PostgreSQL connected"))
  .catch(err => console.error("❌ DB connection error", err));

/* API TO INSERT DATA */
app.post("/api/log", async (req, res) => {
  const { website, category, time_spent } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO time_logs (website, category, time_spent)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [website, category, time_spent]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/", (req, res) => {
  res.send("Backend running with PostgreSQL");
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
