import { useEffect, useState } from "react";
import {
  CheckCircle,
  Target,
  Clock,
  ListChecks,
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import Navbar from "../components/Navbar";

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [topics, setTopics] = useState([]);
  const [difficulty, setDifficulty] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [
          summaryResponse,
          topicsResponse,
          difficultyResponse,
          recommendationsResponse,
        ] = await Promise.all([
          fetch(
            "http://localhost:5000/api/analytics/summary"
          ),
          fetch(
            "http://localhost:5000/api/analytics/topics"
          ),
          fetch(
            "http://localhost:5000/api/analytics/difficulty"
          ),
          fetch(
            "http://localhost:5000/api/recommendations"
          ),
        ]);

        if (
          !summaryResponse.ok ||
          !topicsResponse.ok ||
          !difficultyResponse.ok ||
          !recommendationsResponse.ok
        ) {
          throw new Error("Failed to fetch analytics");
        }

        const summaryData =
          await summaryResponse.json();

        const topicsData =
          await topicsResponse.json();

        const difficultyData =
          await difficultyResponse.json();

        const recommendationsData =
          await recommendationsResponse.json();

        setSummary(summaryData);
        setTopics(topicsData);
        setDifficulty(difficultyData);
        setRecommendations(recommendationsData);
      } catch (error) {
        console.error(error);
        setError("Failed to load analytics.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar
          title="Dashboard"
          subtitle="Here's what's happening with your DSA progress."
        />

        <div className="empty-state">
          <p>Loading analytics...</p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar
          title="Dashboard"
          subtitle="Here's what's happening with your DSA progress."
        />

        <div className="empty-state">
          <p>{error}</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar
        title="Dashboard"
        subtitle="Here's what's happening with your DSA progress."
      />

      {/* STAT CARDS */}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <ListChecks size={20} />
          </div>

          <div>
            <p>Total Problems</p>
            <h2>{summary.totalProblems}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <CheckCircle size={20} />
          </div>

          <div>
            <p>Total Solved</p>
            <h2>{summary.totalSolved}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Target size={20} />
          </div>

          <div>
            <p>Accuracy</p>
            <h2>{summary.accuracy}%</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Clock size={20} />
          </div>

          <div>
            <p>Average Time</p>
            <h2>{summary.averageTime} min</h2>
          </div>
        </div>
      </div>

      {/* TOPIC PERFORMANCE + DIFFICULTY */}

      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="card-header">
            <h3>Topic Performance</h3>
            <span>Accuracy</span>
          </div>

          {topics.length === 0 ? (
            <div className="empty-small">
              No topic data yet.
            </div>
          ) : (
            <div className="topic-list">
              {topics.map((topic) => (
                <div
                  className="topic-row"
                  key={topic.topic}
                >
                  <div className="topic-info">
                    <span>{topic.topic}</span>

                    <small>
                      {topic.solved}/{topic.total} solved
                    </small>
                  </div>

                  <div className="topic-progress">
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${topic.accuracy}%`,
                        }}
                      />
                    </div>

                    <span>
                      {topic.accuracy}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* DIFFICULTY */}

        <div className="analytics-card">
          <div className="card-header">
            <h3>Difficulty Distribution</h3>
          </div>

          {difficulty.length === 0 ? (
            <div className="empty-small">
              No difficulty data yet.
            </div>
          ) : (
            <div className="difficulty-chart">
              <ResponsiveContainer
                width="100%"
                height={230}
              >
                <PieChart>
                  <Pie
                    data={difficulty}
                    dataKey="count"
                    nameKey="difficulty"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {difficulty.map(
                      (entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                        />
                      )
                    )}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* RECOMMENDATIONS */}

      <div className="recommendation-card">
        <div className="card-header">
          <div>
            <h3>Recommended Practice</h3>

            <p className="recommendation-subtitle">
              Topics ranked by where you need the most practice.
            </p>
          </div>
        </div>

        {recommendations.length === 0 ? (
          <div className="empty-small">
            Add more problems to generate recommendations.
          </div>
        ) : (
          <div className="recommendation-list">
            {recommendations
              .slice(0, 3)
              .map((recommendation) => (
                <div
                  className="recommendation-item"
                  key={recommendation.topic}
                >
                  <div className="recommendation-main">
                    <div className="recommendation-topic">
                      <span className="recommendation-dot" />

                      <div>
                        <h4>
                          {recommendation.topic}
                        </h4>

                        <p>
                          {recommendation.reason}
                        </p>
                      </div>
                    </div>

                    <div className="recommendation-score">
                      <span
                        className={`priority ${recommendation.priority.toLowerCase()}`}
                      >
                        {recommendation.priority}
                      </span>

                      <strong>
                        {recommendation.recommendationScore}
                      </strong>
                    </div>
                  </div>

                  <div className="recommendation-details">
                    <span>
                      {recommendation.solved}/
                      {recommendation.totalProblems}{" "}
                      solved
                    </span>

                    <span>
                      {recommendation.accuracy}%
                      {" "}accuracy
                    </span>

                    <span>
                      {recommendation.averageTime}
                      {" "}min average
                    </span>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Dashboard;