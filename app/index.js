const express = require("express");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 3000;

// PostgreSQL connection pool
const pool = new Pool({
	host: process.env.DB_HOST,
	port: process.env.DB_PORT || 5432,
	database: process.env.DB_NAME || "appdb",
	user: process.env.DB_USER || "postgres",
	password: process.env.DB_PASSWORD,
	ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : false,
});

app.use(express.json());

// Root route
app.get("/", (req, res) => {
	res.json({
		message: "Welcome to the DevOps Demo App 🚀",
		version: process.env.APP_VERSION || "1.0.0",
		environment: process.env.NODE_ENV || "development",
	});
});

// Health check route (used by ECS health checks)
app.get("/health", async (req, res) => {
	try {
		await pool.query("SELECT 1");
		res.status(200).json({ status: "healthy", db: "connected" });
	} catch (err) {
		// App is still up even if DB is temporarily unreachable
		res
			.status(200)
			.json({ status: "healthy", db: "unreachable", error: err.message });
	}
});

// list visitors stored in DB
app.get("/visitors", async (req, res) => {
	try {
		await pool.query(`
      CREATE TABLE IF NOT EXISTS visitors (
        id SERIAL PRIMARY KEY,
        visited_at TIMESTAMP DEFAULT NOW()
      )
    `);
		await pool.query("INSERT INTO visitors DEFAULT VALUES");
		const result = await pool.query("SELECT COUNT(*) AS total FROM visitors");
		res.json({ total_visits: parseInt(result.rows[0].total) });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
});

app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});

module.exports = app;

