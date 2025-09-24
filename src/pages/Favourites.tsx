import useNews from "../context/useNews";

export default function Favourites() {
  const { state, dispatch } = useNews();

  if (state.favourites.length === 0) {
    return (
      <div className="favourites-empty">
        <p>No favourites yet. Go to News and add some ⭐</p>
      </div>
    );
  }

  return (
    <div className="favourites-page">
      <header className="favourites-header">
        <h1>Your Favourites</h1>
        <p>Articles you’ve saved for later</p>
      </header>

      {/* Lista de favoritos */}
      <div className="favourites-list">
        {state.favourites.map((n) => (
          <div className="favourites-card" key={n.id}>
            <h2>{n.title}</h2>
            <p>{n.description}</p>
            <div className="favourites-actions">
              <a href={n.url} target="_blank" rel="noopener noreferrer">
                Read more
              </a>
              <button
                className="remove-button"
                onClick={() =>
                  dispatch({ type: "REMOVE_FAV", payload: n.id })
                }
              >
              Remove X
              </button>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
}
