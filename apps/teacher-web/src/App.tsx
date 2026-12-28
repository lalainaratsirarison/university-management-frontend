import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@university/ui";
import { TeacherLayout } from "./layouts/TeacherLayout";
import { teacherNavigation } from "./layouts/teacherNavigation";
import { DashboardPage } from "./pages/DashboardPage";
import { LoginPage } from "./pages/LoginPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProfilePage } from "./pages/ProfilePage";
import { TeachingPage } from "./pages/TeachingPage";
import { SchedulePage } from "./pages/SchedulePage";
import { AttendancePage } from "./pages/AttendancePage";
import { GradesPage } from "./pages/GradesPage";
import { ExamsPage } from "./pages/ExamsPage";

export default function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<TeacherLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path={teacherNavigation.teaching.to} element={<TeachingPage />} />
          <Route path={teacherNavigation.schedule.to} element={<SchedulePage />} />
          <Route path={teacherNavigation.attendance.to} element={<AttendancePage />} />
          <Route path={teacherNavigation.grades.to} element={<GradesPage />} />
          <Route path={teacherNavigation.exams.to} element={<ExamsPage />} />
          <Route path="/profil" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}
