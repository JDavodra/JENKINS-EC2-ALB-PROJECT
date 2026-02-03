const express = require("express");
const { Pool } = require("pg");
const app = express();
const cors = require("cors");
app.use(cors());

app.use(express.json());

//Config from environment (this is critical in Docker/AWS)
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";
const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
    console.error("DATABASE_URL is required")
    process.exit(1);
}

const pool = new Pool({connectionString: DATABASE_URL});

//Health endpoint (ALB + Jenkins will use later)
app.get("/api/health", (req, res) => {
    res.json({ status: "ok", env: NODE_ENV });
});

//   List items 
app.get("/api/items", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT id, name, created_at FROM items ORDER BY id DESC"
        );
        res.json(result.rows);
    } catch(err) {
        console.error("GET /api/items error:", err);
        res.status(500).json({error: "internal_error"});

    }
});

// Create item
app.post("/api/items", async(req, res) => {
    const name = (req.body?.name || "").trim();
    if (!name) return res.status(400).json({ error: "name_required" });
    try {
        const result = await pool.query(
            "INSERT INTO items(name) VALUES($1) RETURNING id, name, created_at",
            [name]
        );
        res.status(201).json(result.rows[0]);
    } catch(err) {
        console.error("POST /api/items error:", err)
        res.status(500).json({error: "internal_error"});
    }
});

let server = app.listen(PORT, () => {
    console.log(`Backend listening on port ${PORT} (env=${NODE_ENV})`);
})

//Graceful shutdown when deploy replaces the container process 
function shutdown(signal) {
    console.log(`Received ${signal}. Closing server...`)
    server.close(async() => {
        try {
            await pool.end();
            console.log("HTTP server closed. Exiting.");
            process.exit(0);
        } catch (err){
            console.error("Shutdown error", err)
            process.exit(1);
        }
        
    });

    setTimeout (() => {
        console.error("Force exiting after 10s timeout.");
        process.exit(1);
    }, 10_000).unref();
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
