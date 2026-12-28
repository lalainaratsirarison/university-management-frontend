export function News() {
  return (
    <section className="section" id="actualites">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Actualités</p>
          <h2>La vie de l'université</h2>
        </header>
        <div className="news-grid">
          <article className="news-card">
            <div className="news-img img-1" aria-hidden="true"></div>
            <div className="news-body">
              <p className="news-meta">Institution · 1er septembre 2025</p>
              <h3>Rentrée 2025 : les inscriptions sont ouvertes</h3>
              <p>Candidatures en ligne, nouveaux parcours, bourses au mérite : tout ce qu'il faut savoir.</p>
            </div>
          </article>
          <article className="news-card">
            <div className="news-img img-2" aria-hidden="true"></div>
            <div className="news-body">
              <p className="news-meta">Vie étudiante · 14 août 2025</p>
              <h3>Les étudiants en informatique primés au hackathon national</h3>
              <p>Une plateforme d'alerte citoyenne pensée pour les zones à connectivité limitée.</p>
            </div>
          </article>
          <article className="news-card">
            <div className="news-img img-3" aria-hidden="true"></div>
            <div className="news-body">
              <p className="news-meta">Partenariat · 2 juillet 2025</p>
              <h3>Nouveau partenariat avec la chambre de commerce</h3>
              <p>Stages garantis et mentors chefs d'entreprise pour les étudiants en gestion et droit.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
