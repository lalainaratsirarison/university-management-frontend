export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="pulse-dot" aria-hidden="true"></span> Rentrée 2025 — candidatures ouvertes</p>
          <h1 id="hero-title">
            L'université qui forme les <em>cadres de demain</em>, à Madagascar.
          </h1>
          <p className="lead">
            Droit, informatique, tourisme, gestion. Des formations exigeantes,
            connectées au terrain, portées par une pédagogie numérique et humaine.
          </p>
          <div className="hero-actions">
            <a href="#formations" className="btn btn-light">Découvrir nos formations</a>
            <a href="#admissions" className="btn btn-accent">Candidater en 15 min</a>
          </div>
          <ul className="hero-trust" aria-label="Confiance">
            <li>🎓 94% d'insertion professionnelle</li>
            <li>🏫 Encadrement 1 enseignant / 15 étudiants</li>
            <li>📈 8 filières Licence & Master</li>
          </ul>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="tile t1"><span>Amphithéâtre</span></div>
          <div className="tile t2"><span>Labo info</span></div>
          <div className="tile t3"><span>Bibliothèque</span></div>
          <div className="tile t4"><span>Cour de justice — Moot Court</span></div>
          <div className="tile t5"><span>Jardin central</span></div>
        </div>
      </div>
    </section>
  );
}
