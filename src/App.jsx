import TeacherMonitoringDashboard from "./pages/TeacherMonitoringDashboard";
import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import SignIn from './pages/SignIn'
import OtpVerify from './pages/OtpVerify'
import SetPassword from './pages/SetPassword'
import Login from './pages/Login'
import ProfileCreate from './pages/ProfileCreate'
import StudentProfile from './pages/StudentProfile'
import TeacherProfile from './pages/TeacherProfile'
import GuardianProfile from './pages/GuardianProfile'
import ParentDashboard from './pages/ParentDashboard'
import SubjectSelect from './pages/SubjectSelect'
import MathsGames from './pages/MathsGames'
import EnglishGames from './pages/EnglishGames'
import GameSelection from './pages/GameSelection'
import StudentDashboard from './pages/StudentDashboard'
import { StarQuestRoutes } from './games/star-quest/StarQuestRoutes'
import { WordWoodsRoutes } from './games/word-woods/WordWoodsRoutes'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signin/otp" element={<OtpVerify />} />
      <Route path="/signin/password" element={<SetPassword />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile/create" element={<ProfileCreate />} />
      <Route path="/profile/student" element={<StudentProfile />} />
      <Route path="/profile/teacher" element={<TeacherProfile />} />
      <Route path="/profile/guardian" element={<GuardianProfile />} />
      <Route path="/guardian/dashboard" element={<ParentDashboard />} />
      <Route path="/teacher/dashboard" element={<TeacherMonitoringDashboard />} />
      <Route path="/student/dashboard" element={<StudentDashboard />} />
      <Route path="/student/subjects" element={<SubjectSelect />} />
      <Route path="/student/subjects/maths" element={<MathsGames />} />
      <Route path="/student/subjects/english" element={<EnglishGames />} />
      <Route path="/games/select" element={<GameSelection />} />
      <Route path="/games/word-woods/*" element={<WordWoodsRoutes />} />
      <Route path="/games/star-quest/*" element={<StarQuestRoutes />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
