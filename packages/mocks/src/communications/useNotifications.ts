import { useEffect, useSyncExternalStore } from "react";
import { announcementStatus, type CommunicationData, type Recipient } from "./models";
import { communicationSnapshot, releaseScheduled, subscribeCommunications } from "./store";

export function useCommunications() {
  const snapshot = useSyncExternalStore(subscribeCommunications, communicationSnapshot);
  useEffect(() => {
    function refresh() { releaseScheduled(); }
    refresh();
    const timer = window.setInterval(refresh, 15000);
    window.addEventListener("focus", refresh);
    return () => { window.clearInterval(timer); window.removeEventListener("focus", refresh); };
  }, []);
  return JSON.parse(snapshot) as CommunicationData;
}

export function useNotifications(recipient: Recipient) {
  const data = useCommunications();
  const byId = new Map(data.announcements.map((item) => [item.id, item]));
  const notifications = data.notifications.filter((item) => item.recipient === recipient).flatMap((item) => {
    const announcement = byId.get(item.announcementId);
    return announcement ? [{ ...item, announcement, available: announcementStatus(announcement) === "published" }] : [];
  });
  return { notifications, unread: notifications.filter(({ readAt, available }) => !readAt && available).length };
}
