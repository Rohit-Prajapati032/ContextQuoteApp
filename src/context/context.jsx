import { createContext, useContext, useEffect, useState } from "react";
import { getQuote } from "../services/api-client";

export const QuoteContext = createContext(null);


export const QuoteProvider = ({ children }) => {
    const [quote, setQuote] = useState({
        content: "Wise men speak because they have something to say; Fools because they have to say something",
        author: "Will Rogers"
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchQuote = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getQuote();
            setQuote(data);
        }
        catch (err) {
            setError("Something went wrong");
        }
        finally {
            setLoading(false)
        }
    }

    // useEffect(() => {
    //     fetchQuote();
    // }, []);

    return <QuoteContext.Provider value={{ quote, loading, error, fetchQuote }}>
        {children}
    </QuoteContext.Provider>
};


export const useQuote = () => {
    const context = useContext(QuoteContext)
    if (!context) throw new Error("useQuote must be used inside QuoteProvider");
    return context;
};