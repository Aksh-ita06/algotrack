import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

function EditProblem() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    topic: "",
    difficulty: "Easy",
    status: "Solved",
    time_taken: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/problems/${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch problem");
        }

        const problem = await response.json();

        setFormData({
          name: problem.name,
          topic: problem.topic,
          difficulty: problem.difficulty,
          status: problem.status,
          time_taken: problem.time_taken || "",
          notes: problem.notes || "",
        });
      } catch (error) {
        console.error(error);
        setError("Failed to load problem.");
      } finally {
        setLoading(false);
      }
    };

    fetchProblem();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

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
        `http://localhost:5000/api/problems/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            time_taken: formData.time_taken
              ? Number(formData.time_taken)
              : null,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update problem");
      }

      navigate("/problems");
    } catch (error) {
      console.error(error);
      setError("Failed to update problem.");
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

  if (error && !formData.name) {
    return (
      <div className="empty-state">
        <p>{error}</p>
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
        <h1>Edit Problem</h1>
        <p>Update your problem details.</p>
      </div>

      <form className="problem-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Problem Name</label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Topic</label>

            <select
              name="topic"
              value={formData.topic}
              onChange={handleChange}
              required
            >
              <option value="">Select topic</option>
              <option value="Arrays">Arrays</option>
              <option value="Strings">Strings</option>
              <option value="Linked List">Linked List</option>
              <option value="Stack">Stack</option>
              <option value="Queue">Queue</option>
              <option value="Trees">Trees</option>
              <option value="Graphs">Graphs</option>
              <option value="Dynamic Programming">
                Dynamic Programming
              </option>
              <option value="Greedy">Greedy</option>
              <option value="Binary Search">Binary Search</option>
            </select>
          </div>

          <div className="form-group">
            <label>Difficulty</label>

            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Status</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Solved">Solved</option>
              <option value="Attempted">Attempted</option>
              <option value="Unsolved">Unsolved</option>
            </select>
          </div>

          <div className="form-group">
            <label>Time Taken (minutes)</label>

            <input
              type="number"
              name="time_taken"
              value={formData.time_taken}
              onChange={handleChange}
              min="1"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Notes</label>

          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="5"
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <Link to="/problems" className="secondary-button">
            Cancel
          </Link>

          <button
            type="submit"
            className="primary-button"
            disabled={saving}
          >
            <Save size={18} />
            {saving ? "Updating..." : "Update Problem"}
          </button>
        </div>
      </form>
    </>
  );
}

export default EditProblem;