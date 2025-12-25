import { useState, useEffect, useRef, useCallback } from "react";
import Question from "../Question";
import Result from "../Result";
import Timer from "./Timer";
import ProgressBar from "./ProgressBar";
import "./Quiz.css";

const Quiz = ({ questions, langage, restartQuiz, saveScore }) => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(18);
  const [paused, setPaused] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);

  const timerRef = useRef(null);

  // ✅ handleAnswer مع useCallback (باش يحيد warning)
  const handleAnswer = useCallback(
    (isCorrect, selectedOption) => {
      clearInterval(timerRef.current);

      setUserAnswers(prev => [
        ...prev,
        {
          question: questions[current].question,
          userAnswer: selectedOption,
          correctAnswer: questions[current].answer,
          isCorrect
        }
      ]);

      if (isCorrect) setScore(prev => prev + 1);
      setCurrent(prev => prev + 1);
      setTime(18);
    },
    [current, questions]
  );

  // ✅ useEffect ديال timer بلا warning
  useEffect(() => {
    if (paused) return;

    timerRef.current = setInterval(() => {
      setTime(prev => {
        if (prev === 1) {
          handleAnswer(false, "⏱ Temps écoulé");
          return 18;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [current, paused, handleAnswer]);

  if (current >= questions.length) {
    return (
      <Result
        score={score}
        total={questions.length}
        langage={langage}
        restartQuiz={restartQuiz}
        saveScore={saveScore}
        userAnswers={userAnswers}
      />
    );
  }

  return (
    <div className="quiz-card shadow p-4 bg-white rounded">

      <button
        className="btn btn-outline-danger btn-sm mb-3"
        onClick={restartQuiz}
      >
        ⬅️ Quitter
      </button>

      <ProgressBar current={current} total={questions.length} />
      <Timer time={time} paused={paused} setPaused={setPaused} />

      <Question
        data={questions[current]}
        handleAnswer={handleAnswer}
      />
    </div>
  );
};

export default Quiz;

