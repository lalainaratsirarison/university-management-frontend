import { announcementStatus, defaultAudience, demoStudentRecipient, demoTeacherRecipient,
  type Announcement, type CommunicationData, type Notification, type Recipient } from "./models";

const key = "inedit.demo.communications.v1";
const listeners = new Set<() => void>();
const welcomeDate = "2026-09-07T06:00:00.000Z";
const welcomes: Recipient[] = ["account:ADM-001", "account:ADM-002", demoStudentRecipient, demoTeacherRecipient];
const welcome: Announcement = {
  id: "bienvenue", revision: 1, authorId: "SYSTEME", author: "INEDIT Université", updatedAt: welcomeDate,
  title: "Bienvenue sur UniPortail", body: "Retrouvez ici les annonces de l’université et les informations destinées à votre espace.",
  category: "campus", priority: "normal", audience: defaultAudience, expiresAt: "", status: "published",
  audienceLabel: "Tout le campus", recipients: welcomes, publishedAt: welcomeDate, history: [],
};
const demoData = JSON.stringify({
  announcements: [welcome],
  notifications: welcomes.map((recipient) => ({ id: welcome.id + ":" + recipient, recipient, announcementId: welcome.id, deliveredAt: welcomeDate })),
});

export function communicationSnapshot() { return localStorage.getItem(key) ?? demoData; }
export function readCommunications() { return JSON.parse(communicationSnapshot()) as CommunicationData; }

export function writeCommunications(data: CommunicationData) {
  localStorage.setItem(key, JSON.stringify(data));
  listeners.forEach((listener) => listener());
}

export function resetCommunications() {
  localStorage.removeItem(key);
  listeners.forEach((listener) => listener());
}

export function subscribeCommunications(listener: () => void) {
  listeners.add(listener);
  const storage = (event: StorageEvent) => { if (event.key === key || event.key === null) listener(); };
  window.addEventListener("storage", storage);
  return () => { listeners.delete(listener); window.removeEventListener("storage", storage); };
}

export function publishAnnouncement(data: CommunicationData, item: Announcement, at: string, actorId: string) {
  item.status = "published";
  item.publishedAt = at;
  item.updatedAt = at;
  item.revision++;
  item.history.unshift({ id: crypto.randomUUID(), actorId, label: "Annonce publiée", at, detail: item.recipients.length + " destinataire(s)" });
  const existing = new Set(data.notifications.filter(({ announcementId }) => announcementId === item.id).map(({ recipient }) => recipient));
  data.notifications.unshift(...item.recipients.filter((recipient) => !existing.has(recipient)).map((recipient): Notification => ({
    id: item.id + ":" + recipient, recipient, announcementId: item.id, deliveredAt: at,
  })));
}

export function releaseScheduled(now = new Date().toISOString()) {
  const data = readCommunications();
  const due = data.announcements.filter((item) => item.status === "scheduled" && item.scheduledAt && item.scheduledAt <= now
    && announcementStatus(item, now) !== "expired");
  if (!due.length) return;
  for (const item of due) publishAnnouncement(data, item, now, "SYSTEME");
  writeCommunications(data);
}

export function readNotification(recipient: Recipient, id?: string) {
  const data = readCommunications();
  const now = new Date().toISOString();
  const rows = data.notifications.filter((item) => item.recipient === recipient && !item.readAt && (!id || item.id === id));
  if (!rows.length) return;
  for (const item of rows) item.readAt = now;
  writeCommunications(data);
}
