import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Result = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const score = location.state?.score || 0;
  const total = location.state?.total || 0;
  const answers = location.state?.answers || [];

  const [viewWork, setViewWork] = useState(false);

  if (!viewWork) {
    return (
      <div className="result-container">
        <h1>Quiz Completed!</h1>
        <p>
          Your Score: {score} / {total}
        </p>
        <button className="view-work-btn" onClick={() => setViewWork(true)}>
          View Your Work
        </button>
        <button className="home-btn" onClick={() => navigate("/")}>
          Back to Home
        </button>

        <style>{`
          .result-container {
            max-width: 600px;
            margin: 2rem auto;
            text-align: center;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }
          h1 {
            font-size: 2rem;
            margin-bottom: 1rem;
          }
          p {
            font-size: 1.25rem;
            margin-bottom: 1.5rem;
          }
          button {
            margin: 0.5rem;
            padding: 0.75rem 1.5rem;
            font-size: 1rem;
            border-radius: 10px;
            border: none;
            cursor: pointer;
            font-weight: 600;
          }
          .view-work-btn {
            background-color: #3b82f6;
            color: white;
          }
          .view-work-btn:hover {
            background-color: #2563eb;
          }
          .home-btn {
            background-color: #ef4444;
            color: white;
          }
          .home-btn:hover {
            background-color: #b91c1c;
          }
        `}</style>
      </div>
    );
  }

  // View your work page
  return (
    <div className="review-container">
      <h1>Your Quiz Review</h1>
      {answers.map((ans, idx) => (
        <div key={idx} className="question-review">
          <h3 dangerouslySetInnerHTML={{ __html: `Q${idx + 1}: ${ans.question}` }} />
          <ul>
            {ans.options.map((opt, i) => (
              <li
                key={i}
                className={
                  opt === ans.correct
                    ? "correct-answer"
                    : opt === ans.selected
                    ? "your-answer"
                    : ""
                }
                dangerouslySetInnerHTML={{ __html: opt }}
              />
            ))}
          </ul>
          <p>
            {ans.selected === ans.correct ? (
              <span className="correct-text">Correct ✅</span>
            ) : (
              <span className="incorrect-text">
                Incorrect ❌ (Correct: <span dangerouslySetInnerHTML={{ __html: ans.correct }} />)
              </span>
            )}
          </p>
        </div>
      ))}
      <button className="home-btn" onClick={() => navigate("/")}>
        Back to Home
      </button>

      <style>{`
        .review-container {
          max-width: 700px;
          margin: 2rem auto;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        h1 {
          text-align: center;
          margin-bottom: 2rem;
        }
        .question-review {
          background: #f3f4f6;
          padding: 1rem 1.5rem;
          border-radius: 10px;
          margin-bottom: 1.5rem;
        }
        h3 {
          margin-bottom: 0.75rem;
        }
        ul {
          list-style-type: none;
          padding-left: 0;
        }
        li {
          padding: 0.5rem 0.75rem;
          border-radius: 6px;
          margin-bottom: 0.3rem;
          background: white;
        }
        .correct-answer {
          background-color: #dcfce7;
          font-weight: 600;
          border-left: 4px solid #22c55e;
        }
        .your-answer {
          background-color: #fee2e2;
          font-weight: 600;
          border-left: 4px solid #ef4444;
        }
        .correct-text {
          color: #22c55e;
          font-weight: 700;
        }
        .incorrect-text {
          color: #ef4444;
          font-weight: 700;
        }
        .home-btn {
          display: block;
          margin: 2rem auto 0;
          background-color: #3b82f6;
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          font-size: 1.1rem;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
          width: 200px;
        }
        .home-btn:hover {
          background-color: #2563eb;
        }
      `}</style>
    </div>
  );
};

export default Result;
