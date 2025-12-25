import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from 'sweetalert2';


import LanguageSelector from "./components/LanguageSelector";
import Quiz from "./components/Quiz/Quiz";
import { quizData } from "./data/quizData";

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [questions, setQuestions] = useState([]);

  const scores = JSON.parse(localStorage.getItem("quizScores")) || {};

  const handleSelectLanguage = (lang) => {
    const quiz = quizData.find(q => q.langage === lang);
    if (quiz) {
      setSelectedLanguage(lang);
      setQuestions(quiz.questions);
    }
  };

  const restartQuiz = () => {
    setSelectedLanguage(null);
    setQuestions([]);
  };

  const saveScore = (lang, score) => {
    const allScores = JSON.parse(localStorage.getItem("quizScores")) || {};
    allScores[lang] = score;
    localStorage.setItem("quizScores", JSON.stringify(allScores));
  };

  const clearStorage = () => {
    Swal.fire({
    title: 'Êtes-vous sûr ?',
    text: "Supprimer tout les résultats !",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Oui',
    cancelButtonText: 'Annuler'
    }).then((result) => {
    if (result.isConfirmed) {
      // Action à exécuter si confirmé
      localStorage.clear();
      window.location.reload();
      
      Swal.fire('Supprimé !', 'Votre élément a été supprimé.', 'success',2000);
    }
  });
    // if (window.confirm("Supprimer tout les résultats ?")) {
    //   localStorage.clear();
    //   window.location.reload();
    // }
};

  return (
    <div className="container py-5">

      <h1 className="text-center fw-bold mb-3">DevNet Challenge (Développement + Network)</h1>

      {Object.keys(scores).length > 0 && (
        <div className="alert alert-info">
          <strong>📊 Scores :</strong>
          <ol className="mb-0 ps-3">
            {Object.entries(scores).map(([lang, score], i) => (
              <li key={i}>{lang} : {score}</li>
            ))}
          </ol>
        </div>
      )}

      <div className="text-center mb-4">
        <button className="btn btn-danger btn-sm" onClick={clearStorage}>
          🧹 Supprimer scores
        </button>
      </div>

      {!selectedLanguage ? (
        <LanguageSelector
          languages={quizData.map(q => q.langage)}
          selectLanguage={handleSelectLanguage}
        />
      ) : (
        <Quiz
          questions={questions}
          langage={selectedLanguage}
          restartQuiz={restartQuiz}
          saveScore={saveScore}
        />
      )}
    </div>
  );
}

export default App;
