import { Card, Badge, Breadcrumb, CardContent, Container, SectionHeading } from "@university/ui";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CalendarRange, CheckCircle2, GraduationCap, Layers, Users, Briefcase } from "lucide-react";
import { formations, DOMAINES, getFormation } from "../data/site";
import { usePageMeta } from "@university/hooks";
import { cn } from "@university/utils";

export function Formations() {
  usePageMeta("Formations", "Toutes les formations de l'INEDIT Université : Droit, Informatique, Tourisme et Gestion, en Licence et Master.");
  return (
    <div className="animate-fade-in">
      <section className="hero-pattern bg-primary-950 py-16 text-white">
        <Container>
          <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Formations" }]} className="text-slate-300 [&_a]:text-slate-300 [&_span]:text-slate-300" />
          <h1 className="font-display mt-6 text-4xl font-extrabold">Nos formations</h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Quatre domaines d'excellence, chacun décliné en Licence et en Master. Les contenus sont mis à jour chaque année avec nos partenaires professionnels.
          </p>
        </Container>
      </section>

      <Container className="py-16">
        {DOMAINES.map((d) => (
          <section key={d.key} className="mb-14" aria-labelledby={`dom-${d.key}`}>
            <SectionHeading align="left" kicker={d.label} title={d.description} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
              {formations.filter((f) => f.domaine === d.key).map((f) => (
                <FormationCard key={f.id} formation={f} />
              ))}
            </div>
          </section>
        ))}
      </Container>
    </div>
  );
}

export function FormationDetail() {
  const { slug } = useParams();
  const formation = getFormation(slug ?? "");
  usePageMeta(formation?.nom ?? "Formation", formation?.description);
  if (!formation) {
    return (
      <Container className="py-24 text-center">
        <h1 className="font-display text-2xl font-bold">Formation introuvable</h1>
        <p className="mt-2 text-slate-500">La page demandée n'existe pas ou a été déplacée.</p>
        <Link to="/formations" className="mt-6 inline-block font-semibold text-primary-700 hover:underline dark:text-primary-300">Voir toutes les formations</Link>
      </Container>
    );
  }
  const domaine = DOMAINES.find((d) => d.key === formation.domaine);
  return (
    <div className="animate-fade-in">
      <section className={`${domaine?.color} py-14 text-white`}>
        <Container>
          <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Formations", href: "/formations" }, { label: formation.nom }]} className="text-white/70 [&_a]:text-white/70 [&_span]:text-white/70" />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge className="bg-white/15 text-white">{formation.diplome}</Badge>
            <Badge className="bg-white/15 text-white">{domaine?.label}</Badge>
          </div>
          <h1 className="font-display mt-4 text-3xl font-extrabold sm:text-4xl">{formation.nom}</h1>
          <p className="mt-3 max-w-2xl text-white/85">{formation.description}</p>
          <div className="mt-6 flex flex-wrap gap-5 text-sm">
            <span className="flex items-center gap-2"><CalendarRange className="h-4 w-4" aria-hidden="true" /> {formation.duree}</span>
            <span className="flex items-center gap-2"><Layers className="h-4 w-4" aria-hidden="true" /> {formation.modalite}</span>
            <span className="flex items-center gap-2"><Users className="h-4 w-4" aria-hidden="true" /> {formation.capacite} places</span>
          </div>
        </Container>
      </section>

      <Container className="grid gap-12 py-14 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          <section aria-labelledby="objectifs">
            <h2 id="objectifs" className="font-display text-xl font-bold text-slate-900 dark:text-white">Objectifs de la formation</h2>
            <ul className="mt-4 space-y-3">
              {formation.objectifs.map((o) => (
                <li key={o} className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" /> {o}
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="debouches">
            <h2 id="debouches" className="font-display text-xl font-bold text-slate-900 dark:text-white">Débouchés</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {formation.debouches.map((d) => (
                <Badge key={d} variant="secondary" className="flex items-center gap-1.5">
                  <Briefcase className="h-3 w-3" aria-hidden="true" /> {d}
                </Badge>
              ))}
            </div>
          </section>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="p-6">
            <h2 className="font-display font-bold text-slate-900 dark:text-white">Conditions d'admission</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {formation.conditions.map((c) => (
                <li key={c} className="flex gap-2">
                  <span aria-hidden="true" className="text-accent-500">•</span> {c}
                </li>
              ))}
            </ul>
            <Link
              to={`/candidature?formation=${formation.slug}`}
              className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-accent-500 px-5 py-3 font-semibold text-white transition-colors hover:bg-accent-600"
            >
              <GraduationCap className="h-4 w-4" aria-hidden="true" /> Candidater pour cette formation
            </Link>
            <p className="mt-3 text-center text-xs text-slate-500">La formation sera automatiquement préremplie dans votre dossier.</p>
          </Card>
        </aside>
      </Container>
    </div>
  );
}

function FormationCard({ formation }: { formation: (typeof formations)[number] }) {
  const domaine = DOMAINES.find((d) => d.key === formation.domaine);
  return (
    <Link to={`/formations/${formation.slug}`} className="group">
      <Card className="flex h-full items-stretch overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift">
        <div className={cn("w-2 shrink-0", domaine?.color)} aria-hidden="true" />
        <CardContent className="flex flex-1 flex-col py-5">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{formation.diplome}</Badge>
            <Badge variant="secondary">{formation.duree}</Badge>
          </div>
          <h3 className="font-display mt-3 font-bold text-slate-900 group-hover:text-primary-700 dark:text-white">{formation.nom}</h3>
          <p className="mt-2 flex-1 text-sm text-slate-500 dark:text-slate-400">{formation.description}</p>
          <p className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-primary-700 group-hover:underline dark:text-primary-300">
            Voir la formation <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
