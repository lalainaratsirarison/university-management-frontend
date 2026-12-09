import { Card, Badge, Container, Breadcrumb } from "@university/ui";
import { Link, useParams } from "react-router-dom";
import { CalendarDays, UserRound } from "lucide-react";
import { articles, evenements, getArticle } from "../data/site";
import { usePageMeta } from "@university/hooks";

export function Actualites() {
  usePageMeta("Actualités", "Toutes les actualités de l'INEDIT Université.");
  const [featured, ...rest] = articles;
  return (
    <div className="animate-fade-in">
      <section className="hero-pattern bg-primary-950 py-16 text-white">
        <Container>
          <h1 className="font-display text-4xl font-extrabold">Actualités</h1>
          <p className="mt-3 text-slate-300">Vie de campus, résultats, partenariats : suivez le rythme de l'université.</p>
        </Container>
      </section>
      <Container className="py-14">
        <Link to={`/actualites/${featured.slug}`} className="group mb-10 block">
          <Card className="grid overflow-hidden lg:grid-cols-2">
            <div className="h-56 bg-gradient-to-br from-primary-700 via-primary-900 to-accent-700 lg:h-auto" aria-hidden="true" />
            <div className="p-8">
              <Badge variant="secondary">{featured.categorie}</Badge>
              <h2 className="font-display mt-3 text-2xl font-bold group-hover:text-primary-700 dark:text-white dark:group-hover:text-primary-300">{featured.titre}</h2>
              <p className="mt-3 text-slate-500 dark:text-slate-400">{featured.extrait}</p>
              <p className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                {new Date(featured.date).toLocaleDateString("fr-FR", { dateStyle: "long" })}
              </p>
            </div>
          </Card>
        </Link>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a) => (
            <Link key={a.id} to={`/actualites/${a.slug}`} className="group">
              <Card className="h-full overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift">
                <div className="h-36 bg-gradient-to-br from-primary-800 to-info" aria-hidden="true" />
                <div className="p-5">
                  <Badge variant="secondary">{a.categorie}</Badge>
                  <h3 className="font-display mt-2 font-bold group-hover:text-primary-700 dark:text-white">{a.titre}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{a.extrait}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}

export function ArticleDetail() {
  const { slug } = useParams();
  const article = getArticle(slug ?? "");
  usePageMeta(article?.titre ?? "Article", article?.extrait);
  if (!article) {
    return (
      <Container className="py-24 text-center">
        <h1 className="font-display text-2xl font-bold">Article introuvable</h1>
        <Link to="/actualites" className="mt-6 inline-block font-semibold text-primary-700 hover:underline dark:text-primary-300">Retour aux actualités</Link>
      </Container>
    );
  }
  const similaires = articles.filter((a) => a.id !== article.id).slice(0, 2);
  return (
    <div className="animate-fade-in">
      <Container className="max-w-3xl py-14">
        <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Actualités", href: "/actualites" }, { label: article.titre }]} />
        <article className="mt-8">
          <Badge variant="secondary">{article.categorie}</Badge>
          <h1 className="font-display mt-4 text-3xl font-extrabold leading-tight text-slate-900 dark:text-white">{article.titre}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4" aria-hidden="true" /> {new Date(article.date).toLocaleDateString("fr-FR", { dateStyle: "long" })}</span>
            <span className="flex items-center gap-1.5"><UserRound className="h-4 w-4" aria-hidden="true" /> {article.auteur}</span>
          </p>
          <div className="mt-8 h-64 rounded-2xl bg-gradient-to-br from-primary-700 via-primary-900 to-accent-700" aria-hidden="true" />
          <div className="mt-8 space-y-5 leading-relaxed text-slate-600 dark:text-slate-300">
            {article.contenu.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </article>
        <section aria-labelledby="similaires" className="mt-14">
          <h2 id="similaires" className="font-display text-lg font-bold text-slate-900 dark:text-white">À lire aussi</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {similaires.map((a) => (
              <Link key={a.id} to={`/actualites/${a.slug}`} className="group rounded-xl border border-slate-200 p-4 transition-colors hover:border-primary-300 dark:border-slate-800">
                <Badge variant="secondary">{a.categorie}</Badge>
                <p className="font-display mt-2 font-semibold group-hover:text-primary-700 dark:text-white">{a.titre}</p>
              </Link>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}

export function VieUniversitaire() {
  usePageMeta("Vie universitaire", "Vie étudiante, activités, événements et galerie de l'INEDIT Université.");
  return (
    <div className="animate-fade-in">
      <section className="hero-pattern bg-primary-950 py-16 text-white">
        <Container>
          <h1 className="font-display text-4xl font-extrabold">Vie universitaire</h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Clubs, activités culturelles, sport, associations : la vie sur le campus ne se limite pas aux cours.
          </p>
        </Container>
      </section>
      <Container className="py-14">
        <section aria-labelledby="agenda">
          <h2 id="agenda" className="font-display text-2xl font-bold text-slate-900 dark:text-white">Agenda des événements</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {evenements.map((e) => (
              <Card key={e.titre} className="flex items-center gap-4 p-5">
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-primary-800 font-display font-bold leading-none text-white">
                  <span className="text-lg">{e.date.split(" ")[0]}</span>
                  <span className="text-[10px] uppercase">{e.date.split(" ")[1]}</span>
                </div>
                <div>
                  <Badge variant="secondary">{e.type}</Badge>
                  <h3 className="font-display mt-1 font-bold text-slate-900 dark:text-white">{e.titre}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{e.lieu}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
