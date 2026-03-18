import { useState, useEffect } from "react";
import "./App.css";

export default function App() {

  // ── STATE ──
  const [quote, setQuote] = useState(null);         // current quote
  const [loading, setLoading] = useState(false);    // loading spinner
  const [showLiked, setShowLiked] = useState(false);// toggle liked panel
  const [searchTerm, setSearchTerm] = useState(""); // search input

  // read liked quotes from localStorage on first render
  const [likedQuotes, setLikedQuotes] = useState(
    () => JSON.parse(localStorage.getItem("likedQuotes")) || []
  );

  // ── FETCH QUOTE ──
  // runs on mount (empty []) and on every "New Quote" click
  const fetchQuote = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();
      // normalize API response to our shape { _id, content, author }
      setQuote({ _id: String(data.id), content: data.quote, author: data.author });
    } catch {
      setQuote({ _id: "err", content: "Could not load quote. Check internet.", author: "System" });
    } finally {
      setLoading(false); // always hide spinner
    }
  };

  useEffect(() => { fetchQuote(); }, []); // fetch on mount

  // save liked quotes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("likedQuotes", JSON.stringify(likedQuotes));
  }, [likedQuotes]);

  // LIKE TOGGLE
  const isLiked = quote && likedQuotes.some((q) => q._id === quote._id);

  const toggleLike = () => {
    if (!quote || quote._id === "err") return;
    // if already liked → remove it, else → add it
    setLikedQuotes((prev) =>
      isLiked ? prev.filter((q) => q._id !== quote._id) : [...prev, quote]
    );
  };

  //  SEARCH FILTER 
  // derived value — no extra state needed
  const filteredLiked = likedQuotes.filter((q) =>
    q.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // RENDER 
  return (
    <div className="page">

      <header className="header">
        <h1>🌞 Daily Motivation</h1>
        <p>Your personal quote companion</p>
      </header>

      <div className="card">
        {loading ? (
          // loading state
          <div className="loading-box">
            <div className="spinner"></div>
            <p className="loading-text">Fetching your inspiration...</p>
          </div>
        ) : quote && (
          // quote loaded state
          <>
            <p className="quote-text">"{quote.content}"</p>
            <p className="author-text">— {quote.author}</p>
            <div className="action-row">
              <button onClick={toggleLike} className={`btn ${isLiked ? "btn-liked" : "btn-outline"}`}>
                {isLiked ? "❤️ Liked" : "🤍 Like"}
              </button>
              <button onClick={fetchQuote} disabled={loading} className="btn btn-primary">
                ✨ New Quote
              </button>
            </div>
          </>
        )}
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-num">{likedQuotes.length}</span>
          <span className="stat-label">Quotes Liked</span>
        </div>
        <button onClick={() => setShowLiked((prev) => !prev)} className="btn btn-secondary">
          {showLiked ? "Hide Liked ▲" : "Show Liked ▼"}
        </button>
      </div>

      {showLiked && (
        <div className="liked-section">
          <h2 className="section-title">❤️ Liked Quotes ({likedQuotes.length})</h2>

          <input
            type="text"
            placeholder="Search by quote or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />

          {filteredLiked.length === 0 ? (
            <p className="empty-text">
              {likedQuotes.length === 0 ? "No liked quotes yet. Start liking some! 💛" : "No results found."}
            </p>
          ) : (
            filteredLiked.map((q) => (
              <div key={q._id} className="liked-card">
                <div style={{ flex: 1 }}>
                  <p className="liked-quote">"{q.content}"</p>
                  <p className="liked-author">— {q.author}</p>
                </div>
                <button className="remove-btn" onClick={() => setLikedQuotes((prev) => prev.filter((x) => x._id !== q._id))}>✕</button>
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
}