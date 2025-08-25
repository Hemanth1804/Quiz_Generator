import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://opentdb.com/api.php?amount=10&type=multiple")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.results.map((q) => ({
          question: q.question,
          options: shuffle([...q.incorrect_answers, q.correct_answer]),
          correct_answer: q.correct_answer,
        }));
        setQuestions(formatted);
        setLoading(false);
      })
      .catch(() => alert("Failed to load questions."));
  }, []);

  const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);

  if (loading) return <p>Loading questions...</p>;

  if (currentIndex >= questions.length) {
    // Navigate to result with answers included
    navigate("/result", { state: { score, total: questions.length, answers } });
    return null;
  }

  const currentQuestion = questions[currentIndex];

  const handleOptionChange = (option) => {
    if (!submitted) setSelectedOption(option);
  };

  const handleSubmit = () => {
    if (selectedOption === null) {
      alert("Please select an option before submitting!");
      return;
    }
    setSubmitted(true);
    // Update score
    if (selectedOption === currentQuestion.correct_answer) {
      setScore(score + 1);
    }
    // Save answer for review
    setAnswers([
      ...answers,
      {
        question: currentQuestion.question,
        selected: selectedOption,
        correct: currentQuestion.correct_answer,
        options: currentQuestion.options,
      },
    ]);
  };

  const handleNext = () => {
    setCurrentIndex(currentIndex + 1);
    setSelectedOption(null);
    setSubmitted(false);
  };

  return (
    <div className="quiz-container">
      <h2
        className="question"
        dangerouslySetInnerHTML={{ __html: currentQuestion.question }}
      />
      <ul className="options-list">
        {currentQuestion.options.map((option, idx) => (
          <li key={idx}>
            <label
              className={`option-label ${
                submitted
                  ? option === currentQuestion.correct_answer
                    ? "correct"
                    : option === selectedOption
                    ? "incorrect"
                    : ""
                  : ""
              }`}
            >
              <input
                type="radio"
                name="option"
                value={option}
                checked={selectedOption === option}
                onChange={() => handleOptionChange(option)}
                disabled={submitted}
              />
              <span dangerouslySetInnerHTML={{ __html: option }} />
            </label>
          </li>
        ))}
      </ul>

      {!submitted ? (
        <button className="submit-btn" onClick={handleSubmit}>
          Submit
        </button>
      ) : (
        <button className="next-btn" onClick={handleNext}>
          Next Question
        </button>
      )}

      <p className="progress">
        Question {currentIndex + 1} / {questions.length}
      </p>
      <p className="score">Score: {score}</p>

      <style>{`
        .quiz-container {
          max-width: 600px;
          margin: 2rem auto;
          background: #f9fafb;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #333;
        }
        .question {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .options-list {
          list-style-type: none;
          padding: 0;
          margin-bottom: 1.5rem;
        }
        .option-label {
          display: block;
          background: white;
          padding: 0.75rem 1rem;
          margin-bottom: 0.75rem;
          border-radius: 8px;
          border: 2px solid #ddd;
          cursor: pointer;
          transition: border-color 0.3s, background 0.3s;
        }
        .option-label:hover:not(.correct):not(.incorrect) {
          border-color: #3b82f6;
          background: #ebf2ff;
        }
        .option-label.correct {
          background: #dcfce7;
          border-color: #22c55e;
          font-weight: 600;
        }
        .option-label.incorrect {
          background: #fee2e2;
          border-color: #ef4444;
          font-weight: 600;
        }
        input[type="radio"] {
          margin-right: 12px;
          cursor: pointer;
        }
        .submit-btn, .next-btn {
          background-color: #3b82f6;
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
          font-size: 1rem;
          transition: background-color 0.3s;
        }
        .submit-btn:hover, .next-btn:hover {
          background-color: #2563eb;
        }
        .progress, .score {
          margin-top: 1rem;
          font-size: 1.1rem;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default Quiz;
