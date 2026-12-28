import { Logo } from "./SiteHeader";

const portalUrls = {
  student: import.meta.env.VITE_STUDENT_PORTAL_URL || "http://localhost:5173/portail-etudiant/connexion",
  teacher: import.meta.env.VITE_TEACHER_PORTAL_URL || "http://localhost:5173/portail-enseignant/connexion",
  admin: import.meta.env.VITE_ADMIN_PORTAL_URL || "http://localhost:5173/connexion",
};

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
        <div className="container footer-grid">
          <div>
            <Logo light />
            <p className="footer-about">
              L'INEDIT Université forme les cadres de demain à Madagascar :
              droit, informatique, tourisme et gestion, dans une exigence d'excellence et d'ouverture.
            </p>
          </div>
          <nav aria-label="Navigation pied de page">
            <h3>Navigation</h3>
            <ul>
              <li><a href="#universite">L'Université</a></li>
              <li><a href="#formations">Formations</a></li>
              <li><a href="#admissions">Admissions</a></li>
              <li><a href="#campus">Vie du campus</a></li>
              <li><a href="#actualites">Actualités</a></li>
            </ul>
          </nav>
          <div>
            <h3>Contact</h3>
            <address>
              <p>Lot II J, Antananarivo, Madagascar</p>
              <p><a href="tel:+261340000000">+261 34 00 000 00</a></p>
              <p><a href="mailto:contact@inedit.mg">contact@inedit.mg</a></p>
              <p className="muted">Lun – Ven : 8h – 17h<br />Sam : 8h – 12h</p>
            </address>
          </div>
          <div>
            <h3>Espaces</h3>
            <ul id="connexion">
              <li><a href={portalUrls.student}>Espace étudiant</a></li>
              <li><a href={portalUrls.teacher}>Espace enseignant</a></li>
              <li><a href={portalUrls.admin}>Espace administration</a></li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© 2025 INEDIT Université — Tous droits réservés.</p>
        </div>
      </footer>
  );
}
