import React, { useState } from 'react';
import Question from './components/Question';
import './App.css'; // Assuming you have a CSS file for styling

function App() {
  const questions = [
    {
      question: 'What is the capital of Belgium?',
      option1: 'Brussels',
      option2: 'Berlin',
      option3: 'London',
      option4: 'New Delhi',
      name: 'question1',
    },
    {
      question: 'What is the capital of China?',
      option1: 'Beijing',
      option2: 'Berlin',
      option3: 'Shanghai',
      option4: 'Paris',
      name: 'question2',
    },
    {
      question: 'What is the capital of Nigeria?',
      option1: 'Madrid',
      option2: 'Abuja',
      option3: 'Togo',
      option4: 'Dakar',
      name: 'question3',
    },
    {
      question: 'What is the capital of France?',
      option1: 'Madrid',
      option2: 'Paris',
      option3: 'London',
      option4: 'Abuja',
      name: 'question4',
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  return (
    <div className="app-container">
      <Question
        question={questions[currentQuestion].question}
        option1={questions[currentQuestion].option1}
        option2={questions[currentQuestion].option2}
        option3={questions[currentQuestion].option3}
        option4={questions[currentQuestion].option4}
        name={questions[currentQuestion].name}
      />
      <div className="navigation-buttons">
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="nav-button"
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          disabled={currentQuestion === questions.length - 1}
          className="nav-button"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;