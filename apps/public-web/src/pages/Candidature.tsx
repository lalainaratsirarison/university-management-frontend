import { Card, Badge, Container, Tabs, Select, Input, Alert } from "@university/ui";
import { Link, useSearchParams } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { FileCheck2, ClipboardList, FolderOpen, Send, ShieldCheck } from "lucide-react";
import { formations, DOMAINES, contactInfo } from "../data/site";
import { usePageMeta } from "@university/hooks";

/* =================== PAGE ADMISSIONS =================== */
export function Admissions() {
  usePageMeta("Admissions", "Conditions, procédure et pièces à fournir pour rejoindre l'INEDIT Université.");
  const [tab, setTab] = useState("conditions");
  return (
    <div className="animate-fade-in">
      <section className="hero-pattern bg-primary-950 py-16 text-white">
        <Container>
          <h1 className="font-display text-4xl font-extrabold">Admissions</h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Rejoindre l'INEDIT, c'est un parcours clair et transparent. Voici tout ce qu'il faut savoir avant de candidater.
          </p>
        </Container>
      </section>

      <Container className="py-14">
        <Tabs
          className="mb-8"
          tabs={[
            { id: "conditions", label: "Conditions" },
            { id: "procedure", label: "Procédure" },
            { id: "pieces", label: "Pièces à fournir" },
          ]}
          active={tab}
          onChange={setTab}
        />
        {tab === "conditions" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6">
              <h2 className="font-display font-bold text-slate-900 dark:text-white">Conditions générales</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <li>• Être titulaire du baccalauréat (ou équivalent) pour une Licence</li>
                <li>• Être titulaire d'une Licence pour l'accès en Master</li>
                <li>• Déposer un dossier complet dans les délais de la campagne d'admission</li>
                <li>• Réussir l'entretien ou le test spécifique à la filière</li>
              </ul>
            </Card>
            <Card className="p-6">
              <h2 className="font-display font-bold text-slate-900 dark:text-white">Périodes d'admission</h2>
              <div className="mt-4 space-y-3 text-sm">
                <p className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <Badge variant="secondary">Campagne principale</Badge> 1er septembre — 15 novembre
                </p>
                <p className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <Badge variant="secondary">Campagne secondaire</Badge> 5 janvier — 20 février
                </p>
                <Alert variant="info" title="Places limitées" message="Chaque filière admet un nombre limité d'étudiants pour garantir un encadrement de qualité. Les dossiers sont étudiés au fur et à mesure." />
              </div>
            </Card>
          </div>
        )}
        {tab === "procedure" && (
          <ol className="mx-auto max-w-3xl space-y-4">
            {["Choisir une formation", "Consulter les conditions", "Cliquer sur « Candidater »", "Créer un compte candidat", "Remplir le formulaire en 7 étapes", "Ajouter les pièces justificatives", "Vérifier le dossier", "Soumettre", "Recevoir la confirmation par email"].map((step, i) => (
              <li key={step} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-800 font-bold text-white">{i + 1}</span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{step}</span>
              </li>
            ))}
            <li className="pt-4 text-center">
              <Link to="/candidature" className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-6 py-3 font-semibold text-white hover:bg-accent-600">
                Commencer maintenant <Send className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          </ol>
        )}
        {tab === "pieces" && (
          <div className="mx-auto max-w-3xl space-y-3">
            {[
              { icon: FileCheck2, label: "CIN ou certificat de nationalité", note: "PDF, JPG ou PNG — 10 Mo max" },
              { icon: FileCheck2, label: "Acte de naissance", note: "Copie lisible" },
              { icon: FileCheck2, label: "Dernier diplôme obtenu", note: "Original scanné" },
              { icon: FileCheck2, label: "Relevés de notes", note: "2 dernières années" },
              { icon: FileCheck2, label: "Photo d'identité", note: "Fond neutre, récente" },
              { icon: FileCheck2, label: "Attestations éventuelles (certificats, stages)", note: "Optionnel" },
            ].map((p) => (
              <div key={p.label} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p.icon className="h-5 w-5 shrink-0 text-primary-600 dark:text-primary-300" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{p.label}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{p.note}</p>
                </div>
              </div>
            ))}
            <Alert variant="warning" title="Vérification des fichiers" message="Le serveur contrôle le type MIME réel de chaque fichier. Les formats exécutables sont strictement interdits.">
            </Alert>
          </div>
        )}
      </Container>
    </div>
  );
}

/* =================== CANDIDATURE (7 étapes) =================== */
const STEPS = ["Identité", "Coordonnées", "Formation", "Parcours", "Documents", "Vérification", "Soumission"];

export function Candidature() {
  usePageMeta("Candidature en ligne", "Déposez votre candidature à l'INEDIT Université en 7 étapes.");
  const [params] = useSearchParams();
  const preselected = formations.find((f) => f.slug === params.get("formation"));
  const [step, setStep] = useState(0);

  const [data, setData] = useState({
    nom: "",
    prenoms: "",
    dateNaissance: "",
    lieuNaissance: "",
    genre: "",
    nationalite: "Malagasy",
    adresse: "",
    ville: "",
    telephone: "",
    email: "",
    domaine: preselected?.domaine ?? "",
    formation: preselected?.slug ?? "",
    dernierDiplome: "",
    etablissement: "",
    anneeObtention: "",
    mention: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Chaque étape est validée avant de passer à la suivante
  const validateStep = (s: number): boolean => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!data.nom.trim()) e.nom = "Le nom est requis";
      if (!data.prenoms.trim()) e.prenoms = "Les prénoms sont requis";
      if (!data.dateNaissance) e.dateNaissance = "La date de naissance est requise";
      if (!data.lieuNaissance.trim()) e.lieuNaissance = "Le lieu de naissance est requis";
      if (!data.genre) e.genre = "Le genre est requis";
    }
    if (s === 1) {
      if (!/^\S+@\S+\.\S+$/.test(data.email)) e.email = "Email invalide";
      if (!/^\+?[\d\s-]{8,}$/.test(data.telephone)) e.telephone = "Numéro de téléphone invalide";
      if (!data.ville.trim()) e.ville = "La ville est requise";
    }
    if (s === 2) {
      if (!data.domaine) e.domaine = "Choisissez un domaine";
      if (!data.formation) e.formation = "Choisissez une formation";
    }
    if (s === 3) {
      if (!data.dernierDiplome.trim()) e.dernierDiplome = "Dernier diplôme requis";
      if (!data.anneeObtention || !/^\d{4}$/.test(data.anneeObtention)) e.anneeObtention = "Année invalide (ex. 2024)";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    // TODO : soumission vers la Public API — pour l'instant, écran de confirmation
    setStep(STEPS.length - 1);
  };

  const field = (key: keyof typeof data) => ({
    value: data[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setData((d) => ({ ...d, [key]: e.target.value })),
    error: errors[key],
  });

  return (
    <div className="animate-fade-in">
      <section className="hero-pattern bg-primary-950 py-14 text-white">
        <Container>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Candidature en ligne</h1>
          <p className="mt-2 text-slate-300">Votre dossier est suivi en temps réel. Aucun document n'est requis pour commencer.</p>
        </Container>
      </section>

      <Container className="max-w-3xl py-12">
        {/* Fil d'étapes */}
        <ol className="mb-10 flex items-center justify-between" aria-label="Étapes de la candidature">
          {STEPS.map((label, i) => (
            <li key={label} className="flex flex-1 flex-col items-center" aria-current={i === step ? "step" : undefined}>
              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                i < step ? "bg-success text-white" : i === step ? "bg-accent-500 text-white" : "bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
              }`}>
                {i < step ? "✓" : i + 1}
              </span>
              <span className="mt-1.5 hidden text-[11px] font-medium text-slate-500 sm:block dark:text-slate-400">{label}</span>
            </li>
          ))}
        </ol>

        <Card className="p-6 sm:p-8">
          {step === 0 && (
            <fieldset className="grid gap-4 sm:grid-cols-2">
              <legend className="sr-only">Étape 1 — Identité</legend>
              <Input label="Nom *" required {...field("nom")} />
              <Input label="Prénom(s) *" required {...field("prenoms")} />
              <Input label="Date de naissance *" type="date" {...field("dateNaissance")} />
              <Input label="Lieu de naissance *" required {...field("lieuNaissance")} />
              <Select label="Genre *" name="genre" error={errors.genre} value={data.genre} onChange={(e) => setData((d) => ({ ...d, genre: e.target.value }))}>
                <option value="">— Choisir —</option>
                <option value="F">Féminin</option>
                <option value="M">Masculin</option>
              </Select>
              <Input label="Nationalité" {...field("nationalite")} />
            </fieldset>
          )}

          {step === 1 && (
            <fieldset className="grid gap-4 sm:grid-cols-2">
              <legend className="sr-only">Étape 2 — Coordonnées</legend>
              <div className="sm:col-span-2"><Input label="Adresse" {...field("adresse")} /></div>
              <Input label="Ville *" required {...field("ville")} error={errors.ville} />
              <Input label="Téléphone *" type="tel" placeholder="+261 34 00 000 00" {...field("telephone")} />
              <div className="sm:col-span-2"><Input label="Email *" type="email" autoComplete="email" {...field("email")} /></div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset className="grid gap-4">
              <legend className="sr-only">Étape 3 — Formation demandée</legend>
              <Select label="Domaine *" name="domaine" error={errors.domaine} value={data.domaine} onChange={(e) => setData((d) => ({ ...d, domaine: e.target.value as never, formation: "" }))}>
                <option value="">— Choisir un domaine —</option>
                {DOMAINES.map((d) => <option key={d.key} value={d.key}>{d.label}</option>)}
              </Select>
              <Select label="Formation *" name="formation" error={errors.formation} value={data.formation} onChange={(e) => setData((d) => ({ ...d, formation: e.target.value }))}>
                <option value="">— Choisir une formation —</option>
                {formations.filter((f) => f.domaine === data.domaine).map((f) => (
                  <option key={f.id} value={f.slug}>{f.nom} ({f.diplome})</option>
                ))}
              </Select>
              {preselected ? (
                <Alert variant="success" icon={<ClipboardList className="h-4 w-4" aria-hidden="true" />} title="Formation préremplie" message={`Nous avons repris la formation que vous consultiez (${preselected.nom}). Vous pouvez la modifier.`} />
              ) : null}
            </fieldset>
          )}

          {step === 3 && (
            <fieldset className="grid gap-4 sm:grid-cols-2">
              <legend className="sr-only">Étape 4 — Parcours académique</legend>
              <Input label="Dernier diplôme *" required {...field("dernierDiplome")} error={errors.dernierDiplome} />
              <Input label="Établissement" {...field("etablissement")} />
              <Input label="Année d'obtention *" inputMode="numeric" maxLength={4} {...field("anneeObtention")} error={errors.anneeObtention} />
              <Input label="Mention (optionnel)" {...field("mention")} />
            </fieldset>
          )}

          {step === 4 && (
            <fieldset>
              <legend className="sr-only">Étape 5 — Documents</legend>
              <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
                <FolderOpen className="mx-auto h-10 w-10 text-slate-400" aria-hidden="true" />
                <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">Déposez vos pièces justificatives</p>
                <p className="mt-1 text-xs text-slate-500">PDF, JPG, JPEG, PNG — 10 Mo max par fichier. Le type MIME est vérifié par le serveur.</p>
                <button type="button" className="mt-4 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
                  Choisir des fichiers
                </button>
              </div>
            </fieldset>
          )}

          {step === 5 && (
            <div>
              <h2 className="font-display font-bold text-slate-900 dark:text-white">Vérification de votre dossier</h2>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                {[
                  ["Nom complet", `${data.prenoms} ${data.nom}`],
                  ["Date de naissance", data.dateNaissance || "—"],
                  ["Email", data.email || "—"],
                  ["Téléphone", data.telephone || "—"],
                  ["Formation", formations.find((f) => f.slug === data.formation)?.nom ?? "—"],
                  ["Dernier diplôme", data.dernierDiplome || "—"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
                    <dd className="mt-0.5 font-medium text-slate-900 dark:text-white">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {step === 6 && (
            <div className="text-center">
              <ShieldCheck className="mx-auto h-14 w-14 text-success" aria-hidden="true" />
              <h2 className="font-display mt-4 text-xl font-bold text-slate-900 dark:text-white">Confirmation de soumission</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                Cochez pour confirmer l'exactitude des informations, puis soumettez votre dossier. Vous recevrez un email avec votre numéro de candidature.
              </p>
            </div>
          )}

          {/* Navigation d'étapes */}
          <div className="mt-8 flex justify-between">
            <button type="button" onClick={prev} disabled={step === 0} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium disabled:opacity-40 dark:border-slate-700">
              Retour
            </button>
            {step < 5 ? (
              <button type="button" onClick={next} className="rounded-lg bg-primary-800 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-700">
                Continuer
              </button>
            ) : step === 5 ? (
              <button type="button" onClick={() => setStep(6)} className="rounded-lg bg-primary-800 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-700">
                Tout est correct
              </button>
            ) : (
              <form onSubmit={submit}>
                <button type="submit" className="rounded-lg bg-accent-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-accent-600">
                  Soumettre mon dossier
                </button>
              </form>
            )}
          </div>
        </Card>

        <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          Vos données sont chiffrées et traitées conformément à notre <Link to="/confidentialite" className="underline">politique de confidentialité</Link>.
        </p>
      </Container>
    </div>
  );
}

/* =================== CONTACT =================== */
export function Contact() {
  usePageMeta("Contact", "Contactez l'INEDIT Université : adresse, téléphone, email et formulaire de contact.");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nom: "", email: "", message: "", honeypot: "" });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    // Piège anti-bot : si le champ caché est rempli, on ignore silencieusement
    if (form.honeypot) return;
    setSent(true);
  };

  return (
    <div className="animate-fade-in">
      <section className="hero-pattern bg-primary-950 py-16 text-white">
        <Container>
          <h1 className="font-display text-4xl font-extrabold">Contact</h1>
          <p className="mt-3 text-slate-300">Une question sur nos formations ou votre candidature ? Nous répondons sous 48h ouvrées.</p>
        </Container>
      </section>
      <Container className="grid gap-12 py-14 lg:grid-cols-2">
        <div className="space-y-4">
          {[
            { label: "Adresse", value: contactInfo.adresse },
            { label: "Téléphone", value: contactInfo.telephone },
            { label: "Email", value: contactInfo.email },
            { label: "Horaires d'ouverture", value: contactInfo.horaires },
          ].map((c) => (
            <div key={c.label} className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{c.label}</p>
              <p className="mt-1 font-medium text-slate-900 dark:text-white">{c.value}</p>
            </div>
          ))}
        </div>
        <Card className="p-6 sm:p-8">
          {sent ? (
            <div className="py-10 text-center">
              <Send className="mx-auto h-12 w-12 text-success" aria-hidden="true" />
              <h2 className="font-display mt-4 text-xl font-bold text-slate-900 dark:text-white">Message envoyé !</h2>
              <p className="mt-2 text-sm text-slate-500">Merci de nous avoir contactés, nous revenons vers vous rapidement.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4" noValidate>
              <Input label="Votre nom *" required value={form.nom} onChange={(e) => setForm((f) => ({ ...f, nom: e.target.value }))} />
              <Input label="Votre email *" type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
              {/* Champ invisible : piège anti-bot */}
              <div className="hidden" aria-hidden="true">
                <label>Ne pas remplir<input tabIndex={-1} autoComplete="off" value={form.honeypot} onChange={(e) => setForm((f) => ({ ...f, honeypot: e.target.value }))} /></label>
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Votre message *</label>
                <textarea
                  id="contact-message"
                  required
                  maxLength={2000}
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <button type="submit" className="w-full rounded-lg bg-primary-800 px-6 py-3 font-semibold text-white hover:bg-primary-700">
                Envoyer le message
              </button>
            </form>
          )}
        </Card>
      </Container>
    </div>
  );
}
