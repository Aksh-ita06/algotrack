import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  MoreVertical,
  Pencil,
  Trash2,
} from "lucide-react";

import Navbar from "../components/Navbar";

function Problems() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/problems"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch problems");
      }

      const data = await response.json();
      setProblems(data);
    } catch (error) {
      console.error(error);
      setError("Failed to load problems.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this problem?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/problems/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete problem");
      }

      setProblems((previousProblems) =>
        previousProblems.filter((problem) => problem.id !== id)
      );

      setOpenMenu(null);
    } catch (error) {
      console.error(error);
      setError("Failed to delete problem.");
    }
  };

  return (
    <>
      <Navbar
        title="Problems"
        subtitle="Manage and track your DSA problems."
      />

      <div className="page-actions">
        <div className="search-box large">
          <Search size={18} />
          <input placeholder="Search problems..." />
        </div>

        <Link to="/add-problem" className="primary-button">
          <Plus size={18} />
          Add Problem
        </Link>
      </div>

      <div className="full-table-card">
        {loading && (
          <div className="empty-state">
            <p>Loading problems...</p>
          </div>
        )}

        {error && (
          <div className="empty-state">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && problems.length === 0 && (
          <div className="empty-state">
            <p>No problems added yet.</p>
            <span>Start tracking your DSA journey.</span>
          </div>
        )}

        {!loading && !error && problems.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Problem</th>
                <th>Topic</th>
                <th>Difficulty</th>
                <th>Status</th>
                <th>Time</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {problems.map((problem) => (
                <tr key={problem.id}>
                  <td className="problem-name">
                    {problem.name}
                  </td>

                  <td>
                    <span className="topic-tag">
                      {problem.topic}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`difficulty ${problem.difficulty.toLowerCase()}`}
                    >
                      {problem.difficulty}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`status ${
                        problem.status === "Solved"
                          ? "solved"
                          : "attempted"
                      }`}
                    >
                      {problem.status}
                    </span>
                  </td>

                  <td>
                    {problem.time_taken
                      ? `${problem.time_taken} min`
                      : "-"}
                  </td>

                  <td className="actions-cell">
                    <button
                      className="more-button"
                      onClick={() =>
                        setOpenMenu(
                          openMenu === problem.id
                            ? null
                            : problem.id
                        )
                      }
                    >
                      <MoreVertical size={18} />
                    </button>

                    {openMenu === problem.id && (
                      <div className="problem-menu">
                        <Link to={`/problems/${problem.id}/attempt`} className="menu-item" onClick={() => setOpenMenu(null)}>
                         Record Attempt
                         </Link>
                         
                         <Link to={`/problems/${problem.id}/attempts`} className="menu-item" onClick={() => setOpenMenu(null)}>
                         View Attempts
                         </Link>

                        <Link to={`/edit-problem/${problem.id}`} className="menu-item" onClick={() => setOpenMenu(null)}>
                        <Pencil size={15} />
                        Edit
                        </Link>

                        <button
                          className="menu-item delete-item"
                          onClick={() =>
                            handleDelete(problem.id)
                          }
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default Problems;