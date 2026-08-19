const express = require("express");
const cors = require("cors");

const problemsRouter = require("./routes/problems");
const attemptsRouter = require("./routes/attempts");
const analyticsRouter = require("./routes/analytics");
const recommendationsRouter = require("./routes/recommendations");

const app = express();

const PORT = process.env.PORT || 5000;

const pool = require("./db");

app.use(cors());

app.use(express.json());


// =========================
// API ROUTES
// =========================

app.use("/api/problems", problemsRouter);

app.use("/api/attempts", attemptsRouter);

app.use("/api/analytics", analyticsRouter);

app.use("/api/recommendations", recommendationsRouter);


// =========================
// ROOT
// =========================

app.get("/", (req, res) => {
  res.json({
    message: "AlgoTrack API is running",
  });
});


// =========================
// DATABASE TEST
// =========================

app.get("/api/test-db", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT NOW()"
    );

    res.json({
      message:
        "PostgreSQL connected successfully",

      time: result.rows[0].now,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Database connection failed",
    });
  }
});


// =========================
// START SERVER
// =========================

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});