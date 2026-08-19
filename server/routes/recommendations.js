const express = require("express");
const router = express.Router();

const pool = require("../db");


router.get("/", async (req, res) => {

  try {

    /*
      Get topic-level statistics
      from actual attempts.
    */

    const result = await pool.query(`
      SELECT

        p.topic,

        COUNT(DISTINCT p.id) AS total_problems,

        COUNT(DISTINCT p.id)
          FILTER (
            WHERE p.status = 'Solved'
          ) AS solved_problems,

        COUNT(a.id) AS total_attempts,

        COUNT(a.id)
          FILTER (
            WHERE a.status = 'Solved'
          ) AS successful_attempts,

        COUNT(a.id)
          FILTER (
            WHERE a.status != 'Solved'
          ) AS failed_attempts,

        ROUND(
          AVG(a.time_taken)::numeric,
          1
        ) AS average_time,

        COUNT(a.id)
          FILTER (
            WHERE a.status = 'Solved'
          ) AS solved_attempts,

        COUNT(DISTINCT p.id)
          FILTER (
            WHERE p.difficulty = 'Hard'
          ) AS hard_problems,

        COUNT(DISTINCT p.id)
          FILTER (
            WHERE p.difficulty = 'Medium'
          ) AS medium_problems

      FROM problems p

      LEFT JOIN attempts a
        ON p.id = a.problem_id

      GROUP BY p.topic

      ORDER BY p.topic
    `);


    const recommendations =
      result.rows.map((row) => {

        const totalProblems =
          Number(
            row.total_problems
          );

        const solvedProblems =
          Number(
            row.solved_problems
          );

        const totalAttempts =
          Number(
            row.total_attempts
          );

        const successfulAttempts =
          Number(
            row.successful_attempts
          );

        const failedAttempts =
          Number(
            row.failed_attempts
          );

        const averageTime =
          Number(
            row.average_time || 0
          );

        const hardProblems =
          Number(
            row.hard_problems
          );

        const mediumProblems =
          Number(
            row.medium_problems
          );


        /*
          SOLVING WEAKNESS
        */

        const solvingRate =
          totalProblems === 0
            ? 0
            : solvedProblems /
              totalProblems;

        const weaknessScore =
          (1 - solvingRate) * 40;


        /*
          ATTEMPT FAILURE
        */

        const failureRate =
          totalAttempts === 0
            ? 0
            : failedAttempts /
              totalAttempts;

        const failureScore =
          failureRate * 30;


        /*
          DIFFICULTY
        */

        const difficultyScore =
          Math.min(
            15,
            mediumProblems * 2 +
            hardProblems * 4
          );


        /*
          TIME
        */

        let timeScore = 0;

        if (averageTime >= 45) {

          timeScore = 15;

        } else if (
          averageTime >= 30
        ) {

          timeScore = 10;

        } else if (
          averageTime >= 20
        ) {

          timeScore = 5;

        }


        /*
          FINAL SCORE
        */

        const recommendationScore =
          Math.round(
            weaknessScore +
            failureScore +
            difficultyScore +
            timeScore
          );


        /*
          PRIORITY
        */

        let priority = "Low";

        if (
          recommendationScore >= 70
        ) {

          priority = "High";

        } else if (
          recommendationScore >= 40
        ) {

          priority = "Medium";

        }


        /*
          ACCURACY
        */

        const accuracy =
          totalAttempts === 0
            ? 0
            : Math.round(
                (
                  successfulAttempts /
                  totalAttempts
                ) * 100
              );


        /*
          REASON
        */

        let reason =
          "Keep practicing this topic.";


        if (
          solvingRate < 0.4
        ) {

          reason =
            "Low solving rate. This topic needs more practice.";

        } else if (
          failureRate >= 0.5
        ) {

          reason =
            "You have several unsuccessful attempts in this topic.";

        } else if (
          averageTime >= 30
        ) {

          reason =
            "Your average solving time is high.";

        } else if (
          difficultyScore >= 10
        ) {

          reason =
            "You are working with challenging problems here.";

        }


        return {

          topic:
            row.topic,

          totalProblems,

          solvedProblems,

          totalAttempts,

          successfulAttempts,

          failedAttempts,

          accuracy,

          averageTime,

          weaknessScore:
            Math.round(
              weaknessScore
            ),

          failureScore:
            Math.round(
              failureScore
            ),

          difficultyScore,

          timeScore,

          recommendationScore,

          priority,

          reason,

        };

      });


    /*
      ----------------------------
      RANK
      ----------------------------
    */

    recommendations.sort(
      (a, b) =>
        b.recommendationScore -
        a.recommendationScore
    );


    res.json(
      recommendations
    );


  } catch (error) {

    console.error(
      "Recommendation error:",
      error
    );

    res.status(500).json({

      message:
        "Failed to generate recommendations",

    });

  }

});


module.exports = router;