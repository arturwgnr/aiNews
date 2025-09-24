import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useNews from "../context/useNews";
import type { Article } from "../context/NewsContext";

export default function News() {
  const nav = useNavigate();
  const { dispatch } = useNews(); // 👈 conecta o contexto

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newsList, setNewsList] = useState<Article[]>([]);

  async function fetchNews() {
    try {
      setLoading(true);

      const data = await fetch(
        "https://newsapi.org/v2/everything?q=artificial+intelligence&apiKey=36d084a822e1493f9e43de385673aa7b"
      );

      const res = await data.json();

      if (res.articles) {
        const formatted: Article[] = res.articles.map(
          (a: any, index: number) => ({
            id: index.toString(),
            title: a.title || "No title",
            description: a.description || "No description",
            url: a.url,
            source: a.source?.name || "Unknown",
          })
        );

        setNewsList(formatted);
      }

      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError("Failed to fetch news");
      console.error(err);
    }
  }

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <div className="news-page">
      <header className="news-header">
        <h1>Latest AI News</h1>
        <p>Explore the most recent updates in Artificial Intelligence</p>
        <div className="news-buttons">
          <button className="favourites-button" onClick={() => nav("/news/favourites")}>
            ⭐ Favourites
          </button>
          <button className="back-button" onClick={() => nav("/")}>
            ⬅ Back
          </button>
        </div>
      </header>

      {/* Loading state */}
      {loading && (
        <div className="news-loading">
          <p>Loading news...</p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="news-error">
          <p>{error}</p>
        </div>
      )}

      {/* News list */}
      <div className="news-list">
        {newsList.map((n) => (
          <div key={n.id} className="news-card">
            <h2>{n.title}</h2>
            <p>{n.description}</p>
            <div className="news-actions">
              <a href={n.url} target="_blank" rel="noopener noreferrer">
                Read more
              </a>
              <button
                onClick={() =>
                  dispatch({ type: "ADD_FAV", payload: n })
                }
                className="fav-button"
              >
                ⭐ Fav
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
