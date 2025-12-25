const ProgressBar = ({ current, total }) => {
  const percent = (current / total) * 100;

  return (
    <div className="progress mb-3">
      <div
        className="progress-bar bg-success"
        style={{ width: `${percent}%` }}
      >
        {current}/{total}
      </div>
    </div>
  );
};

export default ProgressBar;