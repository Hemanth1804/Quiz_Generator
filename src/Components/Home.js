import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1>Welcome to the Quiz Timer App</h1>
      <button onClick={() => navigate("/quiz")}>Start Quiz</button>

      <style>{`
        .home-container {
          max-width: 400px;
          margin: 5rem auto;
          text-align: center;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        h1 {
          margin-bottom: 2rem;
          font-size: 2rem;
        }
        button {
          background-color: #3b82f6;
          color: white;
          border: none;
          padding: 1rem 2rem;
          font-size: 1.2rem;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
          transition: background-color 0.3s;
        }
        button:hover {
          background-color: #2563eb;
        }
      `}</style>
    </div>
  );
};

export default Home;
