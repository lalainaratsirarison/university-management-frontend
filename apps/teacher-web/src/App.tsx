import { Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@university/ui";
import { teacherSession } from "@university/mocks/session/portalSessions";
import { PortalSessionProvider, RequirePortalSession } from "../../shared/session/PortalSession";
import { TeacherLayout } from "./layouts/TeacherLayout";
import { teacherNavigation } from "./layouts/teacherNavigation";
import { DashboardPage } from "./pages/DashboardPage";
import { LoginPage } from "./pages/LoginPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProfilePage } from "./pages/ProfilePage";
import { TeachingPage } from "./pages/TeachingPage";
import { SchedulePage } from "./pages/SchedulePage";
import { AttendancePage } from "./pages/AttendancePage";
import { AttendanceSheetPage } from "./pages/AttendanceSheetPage";
import { EvaluationsPage } from "./pages/EvaluationsPage";
import { EvaluationGradesPage } from "./pages/EvaluationGradesPage";
import { ExamsPage } from "./pages/ExamsPage";

export default function App() {
  return (
    <ThemeProvider>
      <PortalSessionProvider demo={teacherSession}>
        <Routes>
          <Route path="/connexion" element={<LoginPage />} />
          <Route path="/login" element={<Navigate to="/connexion" replace />} />
          <Route element={<RequirePortalSession />}>
            <Route element={<TeacherLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path={teacherNavigation.teaching.to} element={<TeachingPage />} />
              <Route path={teacherNavigation.schedule.to} element={<SchedulePage />} />
              <Route path={teacherNavigation.attendance.to} element={<AttendancePage />} />
              <Route path="/presences/seances/:id" element={<AttendanceSheetPage />} />
              <Route path={teacherNavigation.evaluations.to} element={<EvaluationsPage />} />
              <Route path="/evaluations/:id/notes" element={<EvaluationGradesPage />} />
              <Route path="/notes" element={<Navigate to="/evaluations" replace />} />
              <Route path={teacherNavigation.exams.to} element={<ExamsPage />} />
              <Route path="/profil" element={<ProfilePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Route>
        </Routes>
      </PortalSessionProvider>
    </ThemeProvider>
  );
}
