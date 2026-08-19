import { CheckCircle2, Clock3 } from "lucide-react";

function ProblemTable({ problems }) {
  return (
    <div className="problem-table-container">
      <div className="table-header">
        <h2>Recent Problems</h2>
        <span>{problems.length} problems</span>
      </div>

      {problems.length === 0 ? (
        <div className="empty-state">
          <p>No problems added yet.</p>
          <span>Start tracking your DSA journey.</span>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Problem</th>
                <th>Topic</th>
                <th>Difficulty</th>
                <th>Status</th>
                <th>Time</th>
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
                    {problem.status === "Solved" ? (
                      <span className="status solved">
                        <CheckCircle2 size={16} />
                        Solved
                      </span>
                    ) : (
                      <span className="status attempted">
                        <Clock3 size={16} />
                        Attempted
                      </span>
                    )}
                  </td>

                  <td>{problem.time} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ProblemTable;