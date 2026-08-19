import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

function AddProblem() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    topic: "",
    difficulty: "Easy",
    status: "Solved",
    time_taken: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/problems",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            topic: formData.topic,
            difficulty: formData.difficulty,
            status: formData.status,
            time_taken: formData.time_taken
              ? Number(formData.time_taken)
              : null,
            notes: formData.notes,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add problem");
      }

      const data = await response.json();

      console.log("Problem added:", data);

      navigate("/problems");
    } catch (error) {
      console.error(error);
      setError("Failed to add problem. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="form-top">
        <Link to="/problems" className="back-button">
          <ArrowLeft size={18} />
          Back to Problems
        </Link>
      </div>

      <div className="form-header">
        <h1>Add Problem</h1>
        <p>Add a problem to your AlgoTrack collection.</p>
      </div>

      <form className="problem-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Problem Name</label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Two Sum"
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
              placeholder="e.g. 25"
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
            placeholder="What did you learn from this problem?"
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
            disabled={loading}
          >
            <Save size={18} />
            {loading ? "Saving..." : "Save Problem"}
          </button>
        </div>
      </form>
    </>
  );
}

export default AddProblem;