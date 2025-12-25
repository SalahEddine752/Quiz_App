const Timer = ({ time, paused, setPaused }) => {
  return (
    <div className="d-flex justify-content-between mb-3">
      <strong className={time <= 5 ? "text-danger blink" : ""}>
        ⏱ {time}s
      </strong>

      <button
        className="btn btn-warning btn-sm"
        onClick={() => setPaused(!paused)}
      >
        {paused ? "▶️ Resume" : "⏸ Pause"}
      </button>
    </div>
  );
};

export default Timer;


