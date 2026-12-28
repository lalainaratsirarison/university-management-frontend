export const announcementCategories = { academic: "Pédagogie", administration: "Administration", campus: "Vie du campus", service: "Service et maintenance" } as const;
export const announcementPriorities = { low: "Faible", normal: "Normale", high: "Haute", urgent: "Urgente" } as const;
export const announcementStatuses = { draft: "Brouillon", review: "À relire", scheduled: "Programmée", published: "Publiée", expired: "Expirée", archived: "Archivée" } as const;
export type AnnouncementStatus = keyof typeof announcementStatuses;
export type Recipient = `account:${string}` | `teacher:${string}` | `student:${string}`;
export const demoStudentRecipient: Recipient = "student:ETU-2602121";
export const demoTeacherRecipient: Recipient = "teacher:ENS-0001";

export const audienceKinds = { everyone: "Tout le campus", staff: "Personnel", students: "Tous les étudiants", teachers: "Tous les enseignants",
  academic: "Périmètre pédagogique", selected: "Dossiers sélectionnés" } as const;
export interface Audience {
  kind: keyof typeof audienceKinds; keys: Recipient[];
  year: string; programId: string; level: string; cohortId: string; waveId: string; groupId: string;
}
export const defaultAudience: Audience = { kind: "everyone", keys: [], year: "", programId: "", level: "", cohortId: "", waveId: "", groupId: "" };

export interface AnnouncementInput {
  title: string; body: string; category: keyof typeof announcementCategories; priority: keyof typeof announcementPriorities;
  audience: Audience; expiresAt: string;
}
export interface Announcement extends AnnouncementInput {
  id: string; revision: number; status: AnnouncementStatus; authorId: string; author: string; updatedAt: string;
  audienceLabel: string; recipients: Recipient[]; scheduledAt?: string; publishedAt?: string;
  history: { id: string; actorId: string; at: string; label: string; detail: string }[];
}
export interface Notification {
  id: string; recipient: Recipient; announcementId: string; deliveredAt: string; readAt?: string;
}
export interface CommunicationData { announcements: Announcement[]; notifications: Notification[] }

export function announcementStatus(item: Announcement, now = new Date().toISOString()): AnnouncementStatus {
  if ((item.status === "scheduled" || item.status === "published") && item.expiresAt && item.expiresAt <= now) return "expired";
  return item.status;
}

export const notificationDate = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" });
