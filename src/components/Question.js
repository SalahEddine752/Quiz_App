const Question = ({ data, handleAnswer }) => {
  return (
    <>
      <h5 className="mb-3">{data.question}</h5>

      <div className="d-grid gap-2">
        {data.options.map((option, i) => (
          <button
            key={i}
            className="btn btn-outline-primary"
            onClick={() => handleAnswer(option === data.answer, option)}
          >
            {option}
          </button>
        ))}
      </div>
    </>
  );
};

export default Question;
