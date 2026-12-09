import { Card, Badge, CardContent, Container, SectionHeading } from "@university/ui";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, CheckCircle2, Compass, GraduationCap, MapPin, Sparkles, Users } from "lucide-react";
import { DOMAINES, stats, pourquoiInedit, articles, evenements, galerie } from "../data/site";
import { usePageMeta } from "@university/hooks";

const icons: Record<string, typeof Compass> = {
  scale: Compass, cpu: Sparkles, compass: Compass, briefcase: GraduationCap,
  users: Users, rocket: Sparkles, monitor: Compass, award: GraduationCap,
};

export function Home() {
  usePageMeta("Accueil", "INEDIT Université — L'université qui forme les cadres de demain à Madagascar : droit, informatique, tourisme, gestion.");
  return (
    <div className="animate-fade-in">
      <Hero />
      <Stats />
      <FormationsSection />
      <AdmissionsSection />
      <PourquoiSection />
      <ActualitesSection />
      <EvenementsSection />
      <CtaSection />
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-pattern relative overflow-hidden bg-primary-950 py-24 text-white sm:py-32">
      <Container className="relative">
        <Badge variant="secondary" className="mb-6 border border-accent-500/40 bg-accent-500/10 text-accent-400">
          <Sparkles className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" /> Rentrée 2025 — candidatures ouvertes
        </Badge>
        <h1 className="font-display max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
          L'université qui forme les <span className="text-accent-400">cadres de demain</span>, à Madagascar.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
          Droit, informatique, tourisme, gestion : des formations exigeantes, connectées au terrain, portées par une pédagogie numérique et humaine.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link to="/formations" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 font-semibold text-primary-900 transition-transform hover:-translate-y-0.5 hover:shadow-lift">
            Découvrir nos formations <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/candidature" className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-500 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-accent-600">
            Candidater
          </Link>
        </div>
      </Container>
    </section>
  );
}

function Stats() {
  return (
    <section aria-label="Chiffres clés" className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <Container className="grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-display text-4xl font-extrabold text-primary-800 dark:text-primary-300">{s.value}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}

function FormationsSection() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading kicker="Formations" title="Quatre domaines, huit filières" description="Chaque filière existe en Licence et Master, avec des maquettes alignées sur le marché du travail." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DOMAINES.map((d) => (
            <Link key={d.key} to="/formations" className="group">
              <Card className="h-full transition-all hover:-translate-y-1 hover:shadow-lift">
                <div className={`${d.color} rounded-t-lg p-5 text-white`}>
                  <Compass className="h-8 w-8" aria-hidden="true" />
                  <h3 className="font-display mt-3 text-lg font-bold">{d.label}</h3>
                </div>
                <CardContent className="pt-4">
                  <p className="text-sm text-slate-500 dark:text-slate-400">{d.description}</p>
                  <p className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-primary-700 group-hover:underline dark:text-primary-300">
                    Voir les filières <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

function AdmissionsSection() {
  return (
    <section className="bg-primary-900 py-20 text-white">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-400">Admissions</p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Candidater en moins de 15 minutes</h2>
          <p className="mt-4 leading-relaxed text-slate-300">
            Un parcours simple, transparent, et un dossier suivi en temps réel depuis votre espace candidat.
          </p>
          <Link to="/candidature" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent-500 px-6 py-3.5 font-semibold hover:bg-accent-600">
            Commencer ma candidature <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ol className="space-y-4">
          {["Choisir une formation", "Consulter les conditions", "Créer un compte candidat", "Remplir le formulaire en 7 étapes", "Déposer les pièces justificatives", "Soumettre et recevoir une confirmation"].map((step, i) => (
            <li key={step} className="flex items-center gap-4 rounded-xl bg-white/5 p-4 backdrop-blur-sm">
              <span className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-500 font-bold">{i + 1}</span>
              <span className="text-sm font-medium">{step}</span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function PourquoiSection() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading kicker="Pourquoi choisir INEDIT ?" title="Une exigence, quatre promesses" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pourquoiInedit.map((p) => {
            const Icon = icons[p.icon] ?? CheckCircle2;
            return (
              <div key={p.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-card transition-shadow hover:shadow-lift dark:border-slate-800 dark:bg-slate-900">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display font-bold text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{p.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function ActualitesSection() {
  return (
    <section className="bg-slate-100 py-20 dark:bg-slate-900/50">
      <Container>
        <SectionHeading kicker="Actualités" title="La vie de l'université" />
        <div className="grid gap-6 lg:grid-cols-3">
          {articles.slice(0, 3).map((a) => (
            <Link key={a.id} to={`/actualites/${a.slug}`} className="group">
              <Card className="h-full overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift">
                <div className="h-40 bg-gradient-to-br from-primary-700 to-primary-900" aria-hidden="true" />
                <CardContent className="pt-5">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <Badge variant="secondary">{a.categorie}</Badge>
                    <span className="flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                      {new Date(a.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 font-bold leading-snug text-slate-900 group-hover:text-primary-700 dark:text-white">{a.titre}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{a.extrait}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/actualites" className="inline-flex items-center gap-2 font-semibold text-primary-700 hover:underline dark:text-primary-300">
            Toutes les actualités <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

function EvenementsSection() {
  return (
    <section className="py-20">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading align="left" kicker="Agenda" title="Prochains événements" />
          <ul className="space-y-3">
            {evenements.map((e) => (
              <li key={e.titre} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary-300 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-primary-800 font-display font-bold leading-none text-white">
                  <span className="text-lg">{e.date.split(" ")[0]}</span>
                  <span className="text-[10px] uppercase tracking-wide">{e.date.split(" ")[1]}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{e.titre}</h3>
                  <p className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {e.lieu}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading align="left" kicker="Galerie" title="Découvrir le campus" />
          <div className="grid auto-rows-[130px] grid-cols-2 gap-3 sm:grid-cols-3">
            {galerie.map((g) => (
              <div key={g.titre} role="img" aria-label={g.titre} className={`${g.classe} ${g.span} flex items-end rounded-xl bg-gradient-to-br p-3 text-xs font-semibold text-white`}>
                {g.titre}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="bg-primary-950 py-16 text-center text-white">
      <Container>
        <Sparkles className="mx-auto mb-4 h-10 w-10 text-accent-400" aria-hidden="true" />
        <h2 className="font-display text-2xl font-bold">Rejoignez une communauté qui grandit ensemble.</h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-300">Candidatures ouvertes toute l'année pour la prochaine rentrée académique.</p>
        <Link to="/candidature" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent-500 px-8 py-3.5 font-semibold hover:bg-accent-600">
          Je candidate maintenant <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Container>
    </section>
  );
}
