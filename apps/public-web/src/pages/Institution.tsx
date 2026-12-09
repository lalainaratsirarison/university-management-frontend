import { Card, Badge, Breadcrumb, Container } from "@university/ui";
import { Quote } from "lucide-react";
import { valeurs } from "../data/site";
import { usePageMeta } from "@university/hooks";

export function Universite() {
  usePageMeta("L'Université", "Présentation, mission et organisation de l'INEDIT Université.");
  return (
    <div className="animate-fade-in">
      <section className="hero-pattern bg-primary-950 py-16 text-white">
        <Container>
          <h1 className="font-display text-4xl font-extrabold">L'INEDIT Université</h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Une institution jeune, exigeante et ancrée dans son époque, créée pour répondre au défi de l'employabilité à Madagascar.
          </p>
        </Container>
      </section>
      <Container className="py-14">
        <div className="mx-auto max-w-3xl space-y-12">
          <section aria-labelledby="mission">
            <h2 id="mission" className="font-display text-2xl font-bold text-slate-900 dark:text-white">Notre mission</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
              L'INEDIT Université a pour mission de former des diplômés compétents, éthiques et immédiatement opérationnels.
              Nous croyons qu'un enseignement supérieur de qualité se mesure à une chose : ce que les étudiants savent faire, réellement, à la fin de leur parcours.
            </p>
          </section>
          <section aria-labelledby="valeurs">
            <h2 id="valeurs" className="font-display text-2xl font-bold text-slate-900 dark:text-white">Nos valeurs</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {valeurs.map((v) => (
                <Card key={v.titre} className="p-6">
                  <h3 className="font-display font-bold text-primary-800 dark:text-primary-300">{v.titre}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{v.description}</p>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}

export function MotDirecteur() {
  usePageMeta("Mot du Directeur", "Le message du Directeur de l'INEDIT Université.");
  return (
    <div className="animate-fade-in">
      <Container className="max-w-3xl py-16">
        <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "L'Université", href: "/universite" }, { label: "Mot du Directeur" }]} />
        <Card className="mt-8 p-8 sm:p-10">
          <Quote className="h-10 w-10 text-accent-500" aria-hidden="true" />
          <blockquote className="mt-6 space-y-4 leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              « Nous avons fondé l'INEDIT Université sur une conviction simple : le talent est partout, mais l'opportunité ne l'est pas.
              Notre rôle est de créer cette opportunité, puis de l'accompagner jusqu'à l'insertion professionnelle. »
            </p>
            <p>
              « Chaque étudiant qui franchit nos portes rejoint une communauté qui le connaît par son nom.
              C'est cette proximité, combinée à une exigence académique sans compromis, qui fait notre différence. »
            </p>
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
            <span role="img" aria-label="Portrait du Directeur" className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-800 font-display text-lg font-bold text-white">DR</span>
            <div>
              <p className="font-display font-bold text-slate-900 dark:text-white">Dr. RAKOTO Andriamihaja</p>
              <p className="text-sm text-slate-500">Directeur Général — INEDIT Université</p>
            </div>
          </figcaption>
        </Card>
      </Container>
    </div>
  );
}

export function Organisation() {
  usePageMeta("Organisation", "L'organisation de l'INEDIT Université : direction, services et équipes pédagogiques.");
  return (
    <div className="animate-fade-in">
      <Container className="py-16">
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">Organisation</h1>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { titre: "Direction Générale", desc: "Pilotage stratégique, partenariats institutionnels, représentation de l'université." },
            { titre: "Direction des Études", desc: "Maquettes pédagogiques, planning académique, jury et validation des diplômes." },
            { titre: "Service Scolarité", desc: "Inscriptions, dossiers étudiants, emplois du temps et suivi administratif." },
            { titre: "Service Finance", desc: "Scolarité financière, bourses, facturation et paiement en ligne sécurisé." },
            { titre: "Service Communication", desc: "Site web, relations presse, événements et vie de campus." },
            { titre: "Laboratoires & Clubs", desc: "Club info, club droit, incubation de projets étudiants." },
          ].map((d) => (
            <Card key={d.titre} className="p-6">
              <Badge variant="secondary" className="mb-3">{d.titre.split(" ")[0]}</Badge>
              <h2 className="font-display font-bold text-slate-900 dark:text-white">{d.titre}</h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{d.desc}</p>
            </Card>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-slate-500">
          Un organigramme détaillé est publié chaque année et administrable depuis l'espace de gestion.
        </p>
      </Container>
    </div>
  );
}

export function MentionLegale() {
  usePageMeta("Mentions légales");
  return (
    <Container className="max-w-3xl py-16">
      <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">Mentions légales</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-slate-600 dark:text-slate-300">
        <p>Éditeur : INEDIT Université — Lot II J, Antananarivo, Madagascar.</p>
        <p>Directeur de la publication : le Directeur Général de l'INEDIT Université.</p>
        <p>Hébergement : infrastructures de l'établissement, données hébergées à Madagascar.</p>
        <p>Ce site ne collecte des données personnelles que dans le cadre des candidatures et demandes de contact, traitées conformément à la politique de confidentialité.</p>
      </div>
    </Container>
  );
}

export function Confidentialite() {
  usePageMeta("Politique de confidentialité");
  return (
    <Container className="max-w-3xl py-16">
      <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">Politique de confidentialité</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-slate-600 dark:text-slate-300">
        <p>Les données saisies dans les formulaires de candidature et de contact sont utilisées uniquement pour le traitement administratif de votre demande.</p>
        <p>Elles ne sont jamais transmises à des tiers et sont conservées pendant la durée légale de conservation des dossiers étudiants.</p>
        <p>Vous disposez d'un droit d'accès, de rectification et de suppression de vos données en écrivant à <a href="mailto:contact@inedit.mg" className="text-primary-700 underline dark:text-primary-300">contact@inedit.mg</a>.</p>
        <p>Les accès aux espaces authentifiés sont protégés par authentification JWT, avec expiration automatique des sessions.</p>
      </div>
    </Container>
  );
}
