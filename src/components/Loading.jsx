const Loader = () => {
  return (
    <div className="loader-wrapper">
      <div className="text-center">
        <div className="spinner-border text-primary loader-spinner" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 fw-semibold text-secondary">Loading, please wait...</p>
      </div>
    </div>
  );
};

export default Loader;
