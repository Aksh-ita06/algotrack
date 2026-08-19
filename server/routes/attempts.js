const express = require("express");
const router = express.Router();

const pool = require("../db");

/*
  GET ALL ATTEMPTS
  GET /api/attempts
*/

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        a.id,
        a.problem_id,
        p.name AS problem_name,
        p.topic,
        a.status,
        a.time_taken,
        a.notes,
        a.created_at
      FROM attempts a
      JOIN problems p
        ON a.problem_id = p.id
      ORDER BY a.created_at DESC
    `);

    res.json(result.rows);
  } catch (error) {
    console.error("Get attempts error:", error);

    res.status(500).json({
      message: "Failed to fetch attempts",
    });
  }
});


/*
  GET ATTEMPTS FOR ONE PROBLEM

  GET /api/attempts/problem/:problemId
*/

router.get("/problem/:problemId", async (req, res) => {
  try {
    const { problemId } = req.params;

    const result = await pool.query(
      `
      SELECT *
      FROM attempts
      WHERE problem_id = $1
      ORDER BY created_at DESC
      `,
      [problemId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error(
      "Get problem attempts error:",
      error
    );

    res.status(500).json({
      message: "Failed to fetch problem attempts",
    });
  }
});


/*
  CREATE ATTEMPT

  POST /api/attempts
*/

router.post("/", async (req, res) => {
  try {
    const {
      problem_id,
      status,
      time_taken,
      notes,
    } = req.body;

    if (!problem_id || !status) {
      return res.status(400).json({
        message:
          "problem_id and status are required",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO attempts
      (
        problem_id,
        status,
        time_taken,
        notes
      )
      VALUES ($1, $2, $3, $4)
      RETURNING *
      `,
      [
        problem_id,
        status,
        time_taken || null,
        notes || null,
      ]
    );

    /*
      If the attempt was solved,
      update the problem's status too.
    */

    if (status === "Solved") {
      await pool.query(
        `
        UPDATE problems
        SET
          status = 'Solved',
          time_taken = $1
        WHERE id = $2
        `,
        [
          time_taken || null,
          problem_id,
        ]
      );
    }

    res.status(201).json(
      result.rows[0]
    );
  } catch (error) {
    console.error(
      "Create attempt error:",
      error
    );

    res.status(500).json({
      message: "Failed to create attempt",
    });
  }
});


/*
  DELETE ATTEMPT

  DELETE /api/attempts/:id
*/

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM attempts
      WHERE id = $1
      RETURNING *
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Attempt not found",
      });
    }

    res.json({
      message: "Attempt deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete attempt error:",
      error
    );

    res.status(500).json({
      message: "Failed to delete attempt",
    });
  }
});


module.exports = router;