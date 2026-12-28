export function Testimonials() {
  return (
    <section className="section" aria-labelledby="temoins">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Ils en parlent</p>
          <h2 id="temoins">La communauté INEDIT</h2>
        </header>
        <div className="quote-grid">
          <figure className="quote-card">
            <blockquote>
              « Ce qui m'a marqué ? Dès la première semaine, mes professeurs connaissaient mon nom.
              À l'INEDIT, personne ne se perd dans la masse. »
            </blockquote>
            <figcaption><span className="avatar" aria-hidden="true">HT</span> Hasina T. — Master Génie Logiciel</figcaption>
          </figure>
          <figure className="quote-card">
            <blockquote>
              « Mon mémoire de Licence est devenu le plan de gestion de l'agence où je travaille aujourd'hui.
              On apprend en produisant du vrai. »
            </blockquote>
            <figcaption><span className="avatar" aria-hidden="true">MR</span> Maeva R. — Licence Tourisme</figcaption>
          </figure>
          <figure className="quote-card">
            <blockquote>
              « Le forum entreprises m'a mis en contact avec trois cabinets d'avocats.
              J'ai signé mon premier contrat avant même la fin du master. »
            </blockquote>
            <figcaption><span className="avatar" aria-hidden="true">FJ</span> Faniry J. — Master Droit des Affaires</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
