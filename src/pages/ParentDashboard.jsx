import { useEffect, useState } from 'react';
import AIRecommendations from "../components/AIRecommendations";
import ParentAnalytics from "../components/ParentAnalytics";
import BlobMini from "../components/BlobMini";
import { ProfileProgressCards } from "../components/ui/ProfileProgressCards";
import { Link } from "react-router-dom";
import { Brain, Clock3, BookOpen, Smile, Users, Target } from "lucide-react";
import { api } from '../lib/api';
import { Navbar } from '../components/ui/Navbar';

export default function ParentDashboard() {
  const [data, setData] = useState({ focusScore: 0, engagementScore: 0, studyTimeMinutes: 0, lessonsCompleted: 0, recentStates: [] });
  useEffect(() => { api.parentDashboard().then(setData).catch(() => {}); }, []);

  return (
    <div className="min-h-screen bg-[#fdf2f2]">
      <Navbar />
      <div className="flex">
      <div className="w-[220px] bg-[#f9e3e3] p-6 hidden lg:flex flex-col justify-between shadow-sm">
        <div><Link to="/" className="flex items-center gap-3 mb-10"><BlobMini size={34} /><h1 className="text-3xl font-bold text-[#2d1111]">Avenly</h1></Link></div>
      </div>
      <div className="flex-1 p-5 md:p-7">
        <div className="flex items-center justify-between"><div><h1 className="text-2xl md:text-3xl font-bold text-[#2d1111]">Welcome back, Parent</h1><p className="text-gray-600 mt-2 text-sm md:text-base">Here's how your child is learning and growing.</p></div><div className="w-20 h-20 rounded-3xl bg-[#ffdede] flex items-center justify-center"><Users size={34} className="text-pink-500" /></div></div>
        <div className="mt-8 mb-8"><ProfileProgressCards userName="Your Child" completedSteps={[1, 2, 3]} totalSteps={4} stepLabels={['Personal Info', 'Learning Style', 'Preferences', 'Subjects']} accentColor="#f08080" variant="parent" /></div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-6">
          <DashboardCard icon={<Target size={28} />} title="Focus Score" value={`${data.focusScore}%`} subtitle="Current" />
          <DashboardCard icon={<Brain size={28} />} title="Engagement" value={`${data.engagementScore}%`} subtitle="Average" />
          <DashboardCard icon={<Clock3 size={28} />} title="Study Time" value={`${data.studyTimeMinutes}m`} subtitle="Total tracked" />
          <DashboardCard icon={<BookOpen size={28} />} title="Lessons Completed" value={String(data.lessonsCompleted)} subtitle="Across sessions" />
        </div>

        <div className="grid lg:grid-cols-2 gap-5 mt-6">
          <div className="bg-white rounded-[28px] p-6 shadow-sm border border-[#f3dede]"><h2 className="text-xl md:text-2xl font-bold text-[#2d1111] mb-6">Recent Focus Trend</h2><div className="space-y-3">{data.recentStates.map((s, i) => <ProgressBar key={i} width={`${Math.max(5, s.focusScore)}%`} />)}</div></div>
          <div className="bg-white rounded-[28px] p-6 shadow-sm border border-[#f3dede]"><div className="flex items-center gap-4"><div className="bg-[#ffe3e3] p-3 rounded-2xl"><Smile className="text-pink-500" size={30} /></div><div><h2 className="text-xl md:text-2xl font-bold text-[#2d1111]">Emotional Wellbeing</h2><p className="text-sm md:text-base text-gray-600 mt-1">Data-driven feedback</p></div></div></div>
        </div>
        <ParentAnalytics />
        <AIRecommendations />
      </div>
      </div>
    </div>
  );
}

function DashboardCard({ icon, title, value, subtitle }) { return <div className="bg-white rounded-[24px] p-5 shadow-sm border border-[#f3dede]"><div className="w-14 h-14 rounded-2xl bg-[#ffe3e3] flex items-center justify-center text-pink-500">{icon}</div><h3 className="text-base font-medium text-gray-700 mt-4">{title}</h3><p className="text-3xl font-bold text-[#2d1111] mt-1">{value}</p><p className="text-gray-500 mt-2 text-sm">{subtitle}</p></div>; }
function ProgressBar({ width }) { return <div className="w-full h-4 bg-pink-100 rounded-full overflow-hidden"><div className="bg-pink-400 h-full rounded-full" style={{ width }}></div></div>; }
