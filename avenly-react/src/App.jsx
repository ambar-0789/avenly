import TeacherMonitoringDashboard from "./pages/TeacherMonitoringDashboard";
import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import SignIn from './pages/SignIn'
import OtpVerify from './pages/OtpVerify'
import SetPassword from './pages/SetPassword'
import Login from './pages/Login'
import ProfileCreate from './pages/ProfileCreate'
import StudentProfile from './pages/StudentProfile'
import ParentDashboard from './pages/ParentDashboard'
import StudentDashboard from './pages/StudentDashboard'
import TeacherProfile from './pages/TeacherProfile'
import GuardianProfile from './pages/GuardianProfile'
import SubjectSelect from './pages/SubjectSelect'
import MathsGames from './pages/MathsGames'
import EnglishGames from './pages/EnglishGames'
import { StarQuestRoutes } from './games/star-quest/StarQuestRoutes'
import { WordWoodsRoutes } from './games/word-woods/WordWoodsRoutes'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signin/otp" element={<OtpVerify />} />
      <Route path="/signin/password" element={<SetPassword />} />
      <Route path="/login" element={<ProfileCreate />} />
      <Route path="/profile/create" element={<ProfileCreate />} />
      <Route path="/profile/student" element={<StudentProfile />} />
      <Route path="/profile/teacher" element={<TeacherProfile />} />
      <Route path="/profile/guardian" element={<GuardianProfile />} />

      <Route path="/student/subjects" element={<SubjectSelect />} />
      <Route path="/student/subjects/maths" element={<MathsGames />} />
      <Route path="/student/subjects/english" element={<EnglishGames />} />
      <Route path="/games/star-quest/*" element={<StarQuestRoutes />} />

      {/* <Route path="/live" element={<LiveLearning />} /> */}

      {/* NEW DASHBOARD ROUTE */}
      <Route
        path="/student/dashboard"
        element={<StudentDashboard />}
      />
      <Route path="/parent-dashboard" element={<ParentDashboard />} />
      <Route
  path="/teacher-monitor"
  element={<TeacherMonitoringDashboard />}
/>

      {/* FALLBACK */}

      <Route path="/games/word-woods/*" element={<WordWoodsRoutes />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
