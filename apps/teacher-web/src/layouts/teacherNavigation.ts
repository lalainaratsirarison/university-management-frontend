import { LayoutDashboard, BookOpen, CalendarDays, ClipboardCheck, ListChecks, Eye } from "lucide-react";
import type { NavigationItem } from "@university/ui";

export const teacherNavigation = {
  dashboard: { to: "/", label: "Accueil", icon: LayoutDashboard },
  teaching: { to: "/cours", label: "Enseignements", icon: BookOpen },
  schedule: { to: "/emploi-du-temps", label: "Emploi du temps", icon: CalendarDays },
  attendance: { to: "/presences", label: "Présences", icon: ClipboardCheck },
  grades: { to: "/notes", label: "Saisie des notes", icon: ListChecks },
  exams: { to: "/examens", label: "Surveillances", icon: Eye },
} satisfies Record<string, NavigationItem>;
