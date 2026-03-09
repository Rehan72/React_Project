import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { db } from "./src/db/client";
import { sql } from "drizzle-orm";
import authRoutes from "./src/routes/auth";

const app = express();
const PORT = 4000;

// Middleware
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"], // Frontend dev servers
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/auth", authRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// DB check
app.get("/api/db-check", async (req, res) => {
  try {
    // Test the database connection
    const result = await db.execute(sql`SELECT 1`);
    res.json({ status: "ok", db: "connected" });
  } catch (err: any) {
    res.json({ status: "error", db: "disconnected", error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});
