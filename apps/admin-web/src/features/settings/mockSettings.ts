import { mockAudit } from "../audit/mockAudit";

const storageKey = "inedit.admin.demo.settings.v1";

export const timeZones = [
  { id: "Indian/Antananarivo", label: "Antananarivo (UTC+3)" },
  { id: "Indian/Mauritius", label: "Port-Louis (UTC+4)" },
  { id: "Europe/Paris", label: "Paris (Europe/Paris)" },
  { id: "UTC", label: "UTC" },
] as const;

export const notificationSettings = [
  { id: "scheduleConflict", label: "Conflits horaires", description: "Alerter en cas de chevauchement de salles ou de cours." },
  { id: "gradesPublished", label: "Publication des notes", description: "Notifier les étudiants dès la publication de leurs résultats." },
  { id: "newRegistrations", label: "Nouvelles inscriptions", description: "Recevoir un résumé quotidien des dossiers soumis." },
] as const;

export interface SystemSettings {
  institutionName: string;
  emailDomain: string;
  timeZone: typeof timeZones[number]["id"];
  notifications: Record<typeof notificationSettings[number]["id"], boolean>;
}

const initialSettings: SystemSettings = {
  institutionName: "INEDIT Université",
  emailDomain: "example.test",
  timeZone: "Indian/Antananarivo",
  notifications: { scheduleConflict: true, gradesPublished: true, newRegistrations: false },
};

export const settingsKey = ["admin", "system-settings"] as const;

function read(): SystemSettings {
  const saved = localStorage.getItem(storageKey);
  return saved ? JSON.parse(saved) as SystemSettings : { ...initialSettings, notifications: { ...initialSettings.notifications } };
}

export const mockSettings = {
  read,
  async save(draft: SystemSettings, actorId: string) {
    const institutionName = draft.institutionName.trim();
    const emailDomain = draft.emailDomain.trim().replace(/^@/, "").toLowerCase();
    if (!institutionName || institutionName.length > 120) throw new Error("Renseignez un nom d’établissement de 120 caractères au maximum.");
    if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(emailDomain) || emailDomain.length > 253) {
      throw new Error("Saisissez un domaine comme universite.example.");
    }
    if (!timeZones.some(({ id }) => id === draft.timeZone)) throw new Error("Choisissez un fuseau horaire disponible.");
    const settings: SystemSettings = { ...draft, institutionName, emailDomain };
    localStorage.setItem(storageKey, JSON.stringify(settings));
    mockAudit.record({ action: "SETTINGS_UPDATED", outcome: "recorded", actorId, target: "Configuration du portail" });
    return settings;
  },
  reset() {
    localStorage.removeItem(storageKey);
  },
};
