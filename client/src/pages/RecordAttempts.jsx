import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  ArrowLeft,
  Save,
} from "lucide-react";

function RecordAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [problem, setProblem] =
    useState(null);

  const [formData, setFormData] =
    useState({
      status: "Solved",
      time_taken: "",
      notes: "",
    });

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/problems/${id}`
        );

        if (!response.ok) {
          throw new Error(
            "Failed to fetch problem"
          );
        }

        const data =
          await response.json();

        setProblem(data);
      } catch (error) {
        console.error(error);

        setError(
          "Failed to load problem."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProblem();
  }, [id]);


  const handleChange = (e) => {
    const { name, value } =
      e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/attempts",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            problem_id: Number(id),

            status:
              formData.status,

            time_taken:
              formData.time_taken
                ? Number(
                    formData.time_taken
                  )
                : null,

            notes:
              formData.notes,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to record attempt"
        );
      }

      navigate(
        `/problems/${id}/attempts`
      );
    } catch (error) {
      console.error(error);

      setError(
        "Failed to record attempt."
      );
    } finally {
      setSaving(false);
    }
  };


  if (loading) {
    return (
      <div className="empty-state">
        <p>Loading problem...</p>
      </div>
    );
  }


  if (!problem) {
    return (
      <div className="empty-state">
        <p>
          Problem could not be found.
        </p>
      </div>
    );
  }


  return (
    <>

      <div className="form-top">

        <Link
          to="/problems"
          className="back-button"
        >
          <ArrowLeft size={18} />
          Back to Problems
        </Link>

      </div>


      <div className="form-header">

        <h1>
          Record Attempt
        </h1>

        <p>
          Record your progress for{" "}
          <strong>
            {problem.name}
          </strong>
          .
        </p>

      </div>


      <form
        className="problem-form"
        onSubmit={handleSubmit}
      >

        <div className="form-group">

          <label>
            Result
          </label>

          <select
            name="status"
            value={
              formData.status
            }
            onChange={
              handleChange
            }
          >
            <option value="Solved">
              Solved
            </option>

            <option value="Attempted">
              Attempted
            </option>

            <option value="Unsolved">
              Unsolved
            </option>
          </select>

        </div>


        <div className="form-group">

          <label>
            Time Taken
            (minutes)
          </label>

          <input
            type="number"
            name="time_taken"
            value={
              formData.time_taken
            }
            onChange={
              handleChange
            }
            min="1"
          />

        </div>


        <div className="form-group">

          <label>
            Notes
          </label>

          <textarea
            name="notes"
            value={
              formData.notes
            }
            onChange={
              handleChange
            }
            rows="5"
            placeholder="What went well? What did you struggle with?"
          />

        </div>


        {error && (
          <p className="form-error">
            {error}
          </p>
        )}


        <div className="form-actions">

          <Link
            to="/problems"
            className="secondary-button"
          >
            Cancel
          </Link>


          <button
            type="submit"
            className="primary-button"
            disabled={saving}
          >

            <Save size={18} />

            {saving
              ? "Saving..."
              : "Record Attempt"}

          </button>

        </div>

      </form>

    </>
  );
}

export default RecordAttempt;