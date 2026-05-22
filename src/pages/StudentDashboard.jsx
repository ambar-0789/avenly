import { useState, useEffect } from "react";
import {
  Brain,
  Clock,
  BookOpen,
  Smile,
  Target,
  Award,
  Zap,
  Settings,
  LogOut,
  Menu,
  X,
  Sparkles,
} from "lucide-react";

import styles from './StudentDashboard.module.css';

export default function StudentDashboard() {
  const [profileData, setProfileData] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    let data = JSON.parse(sessionStorage.getItem("av_student_profile") || "{}");

    if (!data.name) {
      data = {
        name: "Aarav",
        nickname: "Aaru",
        birthday: "2012-05-15",
        grade: "7",
        gender: "boy",
        learnStyle: "visuals",
        attention: "medium",
        pace: "medium",
        visual: "soft",
        font: "standard",
        sensitive: ["sound"],
        subjects: ["maths", "physics", "english"],
      };

      sessionStorage.setItem("av_student_profile", JSON.stringify(data));
    }

    setProfileData(data);

    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!profileData || !profileData.name) {
    return (
      <div className={styles.loadingScreen}>
        <div className={styles.loadingContent}>
          <div className={styles.loadingEmoji}>🎓</div>
          <h2>Welcome</h2>
          <p>Please complete your profile first</p>
        </div>
      </div>
    );
  }

  const calculateAge = (birthday) => {
    const today = new Date();
    const birthDate = new Date(birthday);
    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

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
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        studentName={profileData.name}
        grade={profileData.grade}
      />

      <div className={styles.mainContent}>
        <div className={styles.mobileHeader}>
          <h1>Avenly</h1>

          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className={styles.contentWrapper}>
          <div className={styles.heroSection}>
            <div className={styles.heroText}>
              <p className={styles.greeting}>{getGreeting()}</p>

              <h1>{profileData.name}</h1>

              <p className={styles.subtitle}>
                Your personalized learning journey awaits.
              </p>
            </div>

            <div className={styles.avatarBox}>
              {profileData.gender === "girl" ? "👧" : "👦"}
            </div>
          </div>

          <div className={styles.statsGrid}>
            <MetricCard icon={<Target size={20} />} label="Grade" value={profileData.grade} />
            <MetricCard icon={<Brain size={20} />} label="Learning" value={profileData.learnStyle} />
            <MetricCard icon={<Zap size={20} />} label="Pace" value={profileData.pace} />
            <MetricCard icon={<Clock size={20} />} label="Focus" value={profileData.attention} />
          </div>

          <div className={styles.sectionGrid}>
            <div className={styles.card}>
              <h2>Your Subjects</h2>

              <div className={styles.subjectGrid}>
                {profileData.subjects.map((subject, idx) => (
                  <SubjectTile key={idx} subject={subject} />
                ))}
              </div>
            </div>

            <div className={styles.card}>
              <h2>Preferences</h2>

              <div className={styles.preferenceList}>
                <PrefTag label="Visual" value={profileData.visual} />
                <PrefTag label="Font" value={profileData.font} />
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.sectionTitle}>
              <Sparkles size={22} />
              <h2>Just For You</h2>
            </div>

            <div className={styles.recommendationGrid}>
              <RecommendationTile
                recommendation={{
                  icon: "🚀",
                  title: "All Set",
                  desc: "Ready to learn"
                }}
              />
            </div>
          </div>

          <div className={styles.profileFooter}>
            <h3>Profile Information</h3>

            <div className={styles.infoGrid}>
              <InfoField label="Full Name" value={profileData.name} />
              <InfoField label="Nickname" value={profileData.nickname} />
              <InfoField label="Age" value={`${calculateAge(profileData.birthday)} years`} />
              <InfoField label="Gender" value={profileData.gender} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Sidebar({ sidebarOpen, setSidebarOpen, studentName, grade }) {
  return (
    <div className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
      <div className={styles.sidebarHeader}>
        <div className={styles.logo}>A</div>
        <h1>Avenly</h1>
      </div>

      <div className={styles.studentInfo}>
        <p>Student</p>
        <h2>{studentName}</h2>
        <span>Grade {grade}</span>
      </div>

      <nav className={styles.navMenu}>
        <SidebarItem icon={<BookOpen size={20} />} text="Dashboard" active />
        <SidebarItem icon={<Target size={20} />} text="My Learning" />
        <SidebarItem icon={<Award size={20} />} text="Achievements" />
        <SidebarItem icon={<Smile size={20} />} text="Progress" />
        <SidebarItem icon={<Settings size={20} />} text="Settings" />
      </nav>

      <button className={styles.logoutButton}>
        <LogOut size={20} />
        Logout
      </button>
    </div>
  );
}

function SidebarItem({ text, icon, active }) {
  return (
    <div className={`${styles.sidebarItem} ${active ? styles.sidebarActive : ''}`}>
      {icon}
      {text}
    </div>
  );
}

function MetricCard({ icon, label, value }) {
  return (
    <div className={styles.metricCard}>
      <div className={styles.metricIcon}>{icon}</div>
      <p>{label}</p>
      <h3>{value}</h3>
    </div>
  );
}

function SubjectTile({ subject }) {
  return (
    <div className={styles.subjectTile}>
      {subject}
    </div>
  );
}

function PrefTag({ label, value }) {
  return (
    <div className={styles.prefTag}>
      <span>{label}</span>
      <div>{value}</div>
    </div>
  );
}

function RecommendationTile({ recommendation }) {
  return (
    <div className={styles.recommendationTile}>
      <div className={styles.recIcon}>{recommendation.icon}</div>
      <h3>{recommendation.title}</h3>
      <p>{recommendation.desc}</p>
    </div>
  );
}

function InfoField({ label, value }) {
  return (
    <div className={styles.infoField}>
      <span>{label}</span>
      <p>{value}</p>
    </div>
  );
}