export function Programs() {
  return (
    <section className="section section-tinted" id="formations">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Formations</p>
          <h2>Quatre domaines, huit filières</h2>
          <p className="section-sub">
            Chaque filière existe en Licence et en Master,
            avec des contenus mis à jour chaque année avec nos partenaires professionnels.
          </p>
        </header>

        <div className="program-grid">
          <article className="program-card">
            <span className="program-icon icon-navy" aria-hidden="true">⚖️</span>
            <h3>Droit</h3>
            <p>Droit privé, droit public, sciences criminelles. Licence et Master en Droit des Affaires.</p>
          </article>
          <article className="program-card">
            <span className="program-icon icon-info" aria-hidden="true">💻</span>
            <h3>Informatique</h3>
            <p>Génie logiciel, réseaux, data et intelligence artificielle. Projets réels dès la première année.</p>
          </article>
          <article className="program-card">
            <span className="program-icon icon-sun" aria-hidden="true">🧭</span>
            <h3>Tourisme</h3>
            <p>Tourisme durable, hôtellerie, médiation culturelle. Valoriser le patrimoine malgache.</p>
          </article>
          <article className="program-card">
            <span className="program-icon icon-green" aria-hidden="true">💼</span>
            <h3>Gestion</h3>
            <p>Management, finance, entrepreneuriat. Les fondamentaux, adaptés au marché régional.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
