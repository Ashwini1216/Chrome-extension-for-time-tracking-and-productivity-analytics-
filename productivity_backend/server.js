const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "tracker_user",
  host: "localhost",
  database: "time_tracker",
  password: "tracker123",
  port: 5432,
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
