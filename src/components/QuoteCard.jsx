import { useQuote } from "../context/context";

const QuoteCard = () => {
    const { quote, loading, error, fetchQuote } = useQuote();
    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
            <div className="card shadow-lg p-4" style={{ maxWidth: "420px" }}>
                <div className="card-body text-center">
                    <h5 className="card-title text-primary mb-3">
                        💡 Quote of the Day
                    </h5>
                    {loading && (
                        <div className="my-4">
                            <div className="spinner-border text-primary" role="status" />
                            <p className="mt-3 text-secondary fw-semibold">
                                Loading quote...
                            </p>
                        </div>
                    )}

                    {!loading && !error && (
                        <span>
                            <p className="card-text fst-italic text-dark fs-5">
                                “{quote?.content}”
                            </p>
                            <p className="text-end text-secondary fw-semibold mt-3">
                                — {quote?.author}
                            </p>
                        </span>
                    )}

                    <hr />

                    <button className="btn btn-outline-primary w-100 mt-2" onClick={fetchQuote}
                        disabled={loading}>
                        {loading ? "Loading......" : "New Qoute"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default QuoteCard;
