import { useNavigate } from "react-router-dom";

export default function Landing() {

  const nav = useNavigate();

  return (
    <div className="landing">
      {/* Header */}
      <header className="landing-header">
        <h1>AI News Portal Lite</h1>
        <p>Stay updated with the latest Artificial Intelligence insights</p>
      </header>

      {/* Hero */}
      <section className="landing-hero">
        <div className="hero-content">
          <h2>Your daily source of curated AI news</h2>
          <button onClick={() => nav("/news")} className="cta-button">Access Portal</button>
        </div>
        <div className="hero-image">
          {/* Aqui você pode colocar uma ilustração futurista ou ícone */}
        </div>
      </section>

      {/* Features */}
      <section className="landing-features">
        <div className="feature">
          <span>⚡</span>
          <p>Fast updates</p>
        </div>
        <div className="feature">
          <span>⭐</span>
          <p>Save your favourites</p>
        </div>
        <div className="feature">
          <span>📊</span>
          <p>Smart statistics</p>
        </div>
        <div className="feature">
          <span>⏳</span>
          <p>More Coming soon</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>AI News Portal Lite © 2025 — Built with React &amp; TypeScript</p>
      </footer>
    </div>
  );
}
