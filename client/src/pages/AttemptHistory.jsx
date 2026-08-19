import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Trash2 } from "lucide-react";

function AttemptHistory() {
  const { id } = useParams();

  const [problem, setProblem] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [problemResponse, attemptsResponse] =
        await Promise.all([
          fetch(`http://localhost:5000/api/problems/${id}`),
          fetch(
            `http://localhost:5000/api/attempts/problem/${id}`
          ),
        ]);

      if (!problemResponse.ok || !attemptsResponse.ok) {
        throw new Error("Failed to load data");
      }

      const problemData = await problemResponse.json();
      const attemptsData = await attemptsResponse.json();

      setProblem(problemData);
      setAttempts(attemptsData);
    } catch (error) {
      console.error(error);
      setError("Failed to load attempts.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (attemptId) => {
    if (!window.confirm("Delete this attempt?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/attempts/${attemptId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete attempt");
      }

      setAttempts((previous) =>
        previous.filter(
          (attempt) => attempt.id !== attemptId
        )
      );
    } catch (error) {
      console.error(error);
      setError("Failed to delete attempt.");
    }
  };

  if (loading) {
    return (
      <div className="empty-state">
        <p>Loading attempts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state">
        <p>{error}</p>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="empty-state">
        <p>Problem not found.</p>
      </div>
    );
  }

  return (
    <>
      <div className="form-top">
        <Link to="/problems" className="back-button">
          <ArrowLeft size={18} />
          Back to Problems
        </Link>
      </div>

      <div className="form-header">
        <h1>{problem.name}</h1>
        <p>Attempt history</p>
      </div>

      <div className="attempt-header">
        <div>
          <strong>{attempts.length}</strong>
          <span> attempts</span>
        </div>

        <Link
          to={`/problems/${id}/attempt`}
          className="primary-button"
        >
          Record Attempt
        </Link>
      </div>

      {attempts.length === 0 ? (
        <div className="empty-state">
          <p>No attempts recorded.</p>
          <span>
            Start recording your practice sessions.
          </span>
        </div>
      ) : (
        <div className="full-table-card">
          <table>
            <thead>
              <tr>
                <th>Result</th>
                <th>Time</th>
                <th>Notes</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {attempts.map((attempt) => (
                <tr key={attempt.id}>
                  <td>
                    <span
                      className={`status ${
                        attempt.status === "Solved"
                          ? "solved"
                          : "attempted"
                      }`}
                    >
                      {attempt.status}
                    </span>
                  </td>

                  <td>
                    {attempt.time_taken
                      ? `${attempt.time_taken} min`
                      : "-"}
                  </td>

                  <td>
                    {attempt.notes || "-"}
                  </td>

                  <td>
                    {new Date(
                      attempt.created_at
                    ).toLocaleDateString()}
                  </td>

                  <td>
                    <button
                      className="more-button"
                      onClick={() =>
                        handleDelete(attempt.id)
                      }
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default AttemptHistory;