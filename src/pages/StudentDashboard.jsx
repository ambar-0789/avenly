import { useState, useEffect } from "react";
import { Brain, Clock, BookOpen, Smile, Target, Award, Zap, Settings, LogOut, Menu, X, Sparkles } from "lucide-react";
import styles from './StudentDashboard.module.css';
import { api } from '../lib/api';
import { Navbar } from '../components/ui/Navbar';

import { useNavigate } from "react-router-dom";

export default function StudentDashboard() {
    const navigate = useNavigate();

  const [profileData, setProfileData] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    api.studentDashboard().then((payload) => {
      const local = JSON.parse(sessionStorage.getItem("av_student_profile") || "{}");
      const fromApi = payload?.profile || {};
      const merged = { ...local, ...fromApi, attention: payload?.analytics?.averageFocus || local.attention || 'medium' };
      setProfileData(merged);
      sessionStorage.setItem("av_student_profile", JSON.stringify(merged));
    }).catch(() => {
      const local = JSON.parse(sessionStorage.getItem("av_student_profile") || "{}");
      setProfileData(local.name ? local : null);
    });

    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!profileData || !profileData.name) {
    return <div className={styles.loadingScreen}><div className={styles.loadingContent}><h2>Welcome</h2><p>Please complete your profile first</p></div></div>;
  }

  const calculateAge = (birthday) => {
    if (!birthday) return '-';
    const today = new Date();
    const birthDate = new Date(birthday);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) age--;
    return age;
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className={styles.dashboard}>
      <Navbar />
      <div className={styles.mainContent}>
        <div className={styles.mobileHeader}>
          <h1>Avenly</h1>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>{sidebarOpen ? <X size={24} /> : <Menu size={24} />}</button></div><div className={styles.contentWrapper}><div className={styles.heroSection}><div className={styles.heroText}><p className={styles.greeting}>{getGreeting()}</p><h1>{profileData.name}</h1><p className={styles.subtitle}>Your personalized learning journey awaits.</p></div><div className={styles.avatarBox}>{profileData.gender === "girl" ? "G" : "B"}</div></div><div className={styles.statsGrid}><MetricCard icon={<Target size={20} />} label="Grade" value={profileData.grade} /><MetricCard icon={<Brain size={20} />} label="Learning" value={profileData.learnStyle} /><MetricCard icon={<Zap size={20} />} label="Pace" value={profileData.pace} /><MetricCard icon={<Clock size={20} />} label="Focus" value={String(profileData.attention)} /></div><div className={styles.sectionGrid}><div className={styles.card}><h2>Your Subjects</h2><div className={styles.subjectGrid}>{(profileData.subjects || []).map((subject, idx) => <SubjectTile key={idx} subject={subject} />)}</div></div><div className={styles.card}><h2>Preferences</h2><div className={styles.preferenceList}><PrefTag label="Visual" value={profileData.visual} /><PrefTag label="Font" value={profileData.font} /></div></div></div><div className={styles.profileFooter}><h3>Profile Information</h3><div className={styles.infoGrid}><InfoField label="Full Name" value={profileData.name} /><InfoField label="Nickname" value={profileData.nickname} /><InfoField label="Age" value={`${calculateAge(profileData.birthday)} years`} /><InfoField label="Gender" value={profileData.gender} /></div></div></div></div>
          <div className={styles.profileFooter}>
  <h3>Profile Information</h3>

  <div className={styles.infoGrid}>
    <InfoField label="Full Name" value={profileData.name} />
    <InfoField label="Nickname" value={profileData.nickname} />
    <InfoField
      label="Age"
      value={`${calculateAge(profileData.birthday)} years`}
    />
    <InfoField label="Gender" value={profileData.gender} />
  </div>

<button
  className={styles.subjectSelectButton}
  onClick={() => navigate('/student/subjects')}
>
  <BookOpen size={18} />
  Select Subjects
</button>
</div>
    </div>
  );
}

function Sidebar({ sidebarOpen, studentName, grade }) { return <div className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}><div className={styles.sidebarHeader}><div className={styles.logo}>A</div><h1>Avenly</h1></div><div className={styles.studentInfo}><p>Student</p><h2>{studentName}</h2><span>Grade {grade}</span></div></div>; }
function MetricCard({ icon, label, value }) { return <div className={styles.metricCard}><div className={styles.metricIcon}>{icon}</div><p>{label}</p><h3>{value}</h3></div>; }
function SubjectTile({ subject }) { return <div className={styles.subjectTile}>{subject}</div>; }
function PrefTag({ label, value }) { return <div className={styles.prefTag}><span>{label}</span><div>{value}</div></div>; }
function InfoField({ label, value }) { return <div className={styles.infoField}><span>{label}</span><p>{value}</p></div>; }
