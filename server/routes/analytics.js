const express = require("express");
const router = express.Router();

const pool = require("../db");

/*
  GET /api/analytics/summary

  Returns the main dashboard statistics.
*/
router.get("/summary", async (req, res) => {
  try {
    const totalResult = await pool.query(`
      SELECT COUNT(*) AS total
      FROM problems
    `);

    const solvedResult = await pool.query(`
      SELECT COUNT(*) AS solved
      FROM problems
      WHERE status = 'Solved'
    `);

    const attemptedResult = await pool.query(`
      SELECT COUNT(*) AS attempted
      FROM problems
      WHERE status IN ('Solved', 'Attempted')
    `);

    const averageTimeResult = await pool.query(`
      SELECT COALESCE(ROUND(AVG(time_taken)::numeric, 1), 0) AS average_time
      FROM problems
      WHERE time_taken IS NOT NULL
    `);

    const total = Number(totalResult.rows[0].total);
    const solved = Number(solvedResult.rows[0].solved);
    const attempted = Number(attemptedResult.rows[0].attempted);

    const accuracy =
      attempted === 0
        ? 0
        : Math.round((solved / attempted) * 100);

    res.json({
      totalProblems: total,
      totalSolved: solved,
      accuracy,
      averageTime: Number(
        averageTimeResult.rows[0].average_time
      ),
    });
  } catch (error) {
    console.error("Analytics summary error:", error);

    res.status(500).json({
      message: "Failed to fetch analytics summary",
    });
  }
});


/*
  GET /api/analytics/topics

  Returns performance grouped by topic.
*/
router.get("/topics", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        topic,
        COUNT(*) AS total,
        COUNT(*) FILTER (WHERE status = 'Solved') AS solved
      FROM problems
      GROUP BY topic
      ORDER BY total DESC
    `);

    const topics = result.rows.map((row) => {
      const total = Number(row.total);
      const solved = Number(row.solved);

      return {
        topic: row.topic,
        total,
        solved,
        accuracy:
          total === 0
            ? 0
            : Math.round((solved / total) * 100),
      };
    });

    res.json(topics);
  } catch (error) {
    console.error("Topic analytics error:", error);

    res.status(500).json({
      message: "Failed to fetch topic analytics",
    });
  }
});


/*
  GET /api/analytics/difficulty

  Returns problem distribution by difficulty.
*/
router.get("/difficulty", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        difficulty,
        COUNT(*) AS count
      FROM problems
      GROUP BY difficulty
      ORDER BY
        CASE difficulty
          WHEN 'Easy' THEN 1
          WHEN 'Medium' THEN 2
          WHEN 'Hard' THEN 3
          ELSE 4
        END
    `);

    const difficulty = result.rows.map((row) => ({
      difficulty: row.difficulty,
      count: Number(row.count),
    }));

    res.json(difficulty);
  } catch (error) {
    console.error("Difficulty analytics error:", error);

    res.status(500).json({
      message: "Failed to fetch difficulty analytics",
    });
  }
});


module.exports = router;