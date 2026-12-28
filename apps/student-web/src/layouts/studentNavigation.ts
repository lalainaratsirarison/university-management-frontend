import { CalendarCheck, LayoutDashboard, BookOpen, CalendarDays, ListChecks, GraduationCap, FileText } from "lucide-react";
import type { NavigationItem } from "@university/ui";

export const studentNavigation = {
  dashboard: { to: "/", label: "Accueil", icon: LayoutDashboard },
  courses: { to: "/cours", label: "Mes cours", icon: BookOpen },
  schedule: { to: "/emploi-du-temps", label: "Emploi du temps", icon: CalendarDays },
  attendance: { to: "/assiduite", label: "Assiduité", icon: CalendarCheck },
  grades: { to: "/notes", label: "Notes et résultats", icon: ListChecks },
  exams: { to: "/examens", label: "Examens", icon: GraduationCap },
  requests: { to: "/demarches", label: "Mes démarches", icon: FileText },
} satisfies Record<string, NavigationItem>;
