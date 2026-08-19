const express = require("express");
const router = express.Router();

const pool = require("../db");

// GET all problems
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM problems ORDER BY created_at DESC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch problems",
    });
  }
});

// GET one problem
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM problems WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Problem not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch problem",
    });
  }
});

// POST new problem
router.post("/", async (req, res) => {
  try {
    const {
      name,
      topic,
      difficulty,
      status,
      time_taken,
      notes,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO problems
       (name, topic, difficulty, status, time_taken, notes)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [name, topic, difficulty, status, time_taken, notes]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to create problem",
    });
  }
});

// UPDATE problem
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      topic,
      difficulty,
      status,
      time_taken,
      notes,
    } = req.body;

    const result = await pool.query(
      `UPDATE problems
       SET
         name = $1,
         topic = $2,
         difficulty = $3,
         status = $4,
         time_taken = $5,
         notes = $6
       WHERE id = $7
       RETURNING *`,
      [
        name,
        topic,
        difficulty,
        status,
        time_taken,
        notes,
        id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Problem not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to update problem",
    });
  }
});

// DELETE problem
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM problems WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Problem not found",
      });
    }

    res.json({
      message: "Problem deleted successfully",
      problem: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to delete problem",
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT *
      FROM problems
      WHERE id = $1
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Problem not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(
      "Get problem by ID error:",
      error
    );

    res.status(500).json({
      message: "Failed to fetch problem",
    });
  }
});

module.exports = router;