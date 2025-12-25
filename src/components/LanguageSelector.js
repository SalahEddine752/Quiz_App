const LanguageSelector = ({ languages, selectLanguage }) => {
  const scores = JSON.parse(localStorage.getItem("quizScores")) || {};

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card p-4 shadow">
          <h3 className="text-center mb-3">📚 Choisissez votre thème</h3>

          {languages.map((lang, i) => (
            <button
              key={i}
              className="btn btn-outline-primary mb-2"
              onClick={() => selectLanguage(lang)}
            >
              {lang}
              {scores[lang] && (
                <small className="d-block text-success">
                  Score : {scores[lang]}
                </small>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LanguageSelector;
