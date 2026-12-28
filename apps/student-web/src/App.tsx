import { Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@university/ui";
import { studentSession } from "@university/mocks/session/portalSessions";
import { PortalSessionProvider, RequirePortalSession } from "../../shared/session/PortalSession";
import { StudentLayout } from "./layouts/StudentLayout";
import { studentNavigation } from "./layouts/studentNavigation";
import { DashboardPage } from "./pages/DashboardPage";
import { LoginPage } from "./pages/LoginPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProfilePage } from "./pages/ProfilePage";
import { CoursesPage } from "./pages/CoursesPage";
import { SchedulePage } from "./pages/SchedulePage";
import { AttendancePage } from "./pages/AttendancePage";
import { ProofsPage } from "./pages/ProofsPage";
import { GradesPage } from "./pages/GradesPage";
import { ExamsPage } from "./pages/ExamsPage";
import { RequestsPage } from "./pages/RequestsPage";

export default function App() {
  return (
    <ThemeProvider>
      <PortalSessionProvider demo={studentSession}>
        <Routes>
          <Route path="/connexion" element={<LoginPage />} />
          <Route path="/login" element={<Navigate to="/connexion" replace />} />
          <Route element={<RequirePortalSession />}>
            <Route element={<StudentLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path={studentNavigation.courses.to} element={<CoursesPage />} />
              <Route path={studentNavigation.schedule.to} element={<SchedulePage />} />
              <Route path={studentNavigation.attendance.to} element={<AttendancePage />} />
              <Route path={studentNavigation.attendance.to + "/justificatifs"} element={<ProofsPage />} />
              <Route path={studentNavigation.grades.to} element={<GradesPage />} />
              <Route path={studentNavigation.exams.to} element={<ExamsPage />} />
              <Route path={studentNavigation.requests.to} element={<RequestsPage />} />
              <Route path="/profil" element={<ProfilePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Route>
        </Routes>
      </PortalSessionProvider>
    </ThemeProvider>
  );
}
