export function CampusLife() {
  return (
    <section className="section section-tinted" id="campus">
      <div className="container split">
        <div className="split-copy">
          <p className="eyebrow">Vie du campus</p>
          <h2>La vie étudiante ne se limite pas aux cours</h2>
          <p>
            Clubs, activités culturelles, sport, associations : le campus est un lieu de vie
            pensé pour grandir ensemble.
          </p>
          <ul className="event-list">
            <li><time>15 OCT</time> Journée portes ouvertes <small>Campus principal — 9h à 17h</small></li>
            <li><time>22 OCT</time> Conférence : droit du numérique <small>Amphithéâtre A — 15h</small></li>
            <li><time>05 NOV</time> Hackathon INEDIT #4 <small>Labo info — 48h non-stop</small></li>
            <li><time>12 NOV</time> Forum entreprises <small>Hall central — journée</small></li>
          </ul>
        </div>
        <div className="split-media gallery" aria-hidden="true">
          <div className="g g1">Cour des étudiants</div>
          <div className="g g2">Labo IA</div>
          <div className="g g3">Cafétéria</div>
          <div className="g g4">Sports</div>
        </div>
      </div>
    </section>
  );
}
