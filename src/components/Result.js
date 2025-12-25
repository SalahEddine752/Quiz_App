import { useEffect } from "react";

const Result = ({
  score,
  total,
  langage,
  restartQuiz,
  saveScore,
  userAnswers
}) => {

  // ✅ useEffect بلا warning
  useEffect(() => {
    saveScore(langage, `${score}/${total}`);
  }, [saveScore, langage, score, total]);

  return (
    <div className="p-4 bg-light rounded shadow">
      <h2 className="text-center text-success">
        🎉 Résultat {langage}
      </h2>

      <h4 className="text-center mb-4">
        {score} / {total}
      </h4>

      <h5>📘 Correction :</h5>

      {userAnswers.map((item, i) => (
        <div key={i} className="mb-2">
          <strong>{i + 1}. {item.question}</strong><br />
          Votre réponse :
          <span className={item.isCorrect ? "text-success" : "text-danger"}>
            {" "}{item.userAnswer}
          </span><br />
          Bonne réponse :
          <span className="text-success">
            {" "}{item.correctAnswer}
          </span>
        </div>
      ))}

      <div className="text-center mt-4">
        <button className="btn btn-primary" onClick={restartQuiz}>
          ⬅️ Retour aux langages
        </button>
      </div>
    </div>
  );
};

export default Result;