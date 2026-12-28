export function Admissions() {
  return (
    <section className="section section-navy" id="admissions">
      <div className="container split">
        <div className="split-copy copy-light">
          <p className="eyebrow eyebrow-sun">Admissions</p>
          <h2>Candidater en moins de 15 minutes</h2>
          <p>
            Un parcours simple, transparent, et un dossier suivi en temps réel
            depuis votre espace candidat.
          </p>
          <a href="mailto:contact@inedit.mg?subject=Candidature%20INEDIT" className="btn btn-accent btn-lg">Contacter le service des admissions</a>
          <p className="tiny-note">✓ Sans engagement · ✓ Dossier consultable à tout moment</p>
        </div>
        <ol className="steps">
          <li><span className="step-num">1</span> Choisir une formation</li>
          <li><span className="step-num">2</span> Consulter les conditions</li>
          <li><span className="step-num">3</span> Créer un compte candidat</li>
          <li><span className="step-num">4</span> Remplir le formulaire en 7 étapes</li>
          <li><span className="step-num">5</span> Déposer les pièces justificatives</li>
          <li><span className="step-num">6</span> Soumettre et recevoir une confirmation</li>
        </ol>
      </div>
    </section>
  );
}
