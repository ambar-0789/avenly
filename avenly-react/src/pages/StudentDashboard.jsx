
import {
  Brain,
  Clock3,
  BookOpen,
  Smile,
  Moon,
  Headphones,
  Target,
} from "lucide-react";

export default function StudentDashboard() {
  const student = {
    name: "Aarav",
    focus: 82,
    cognitiveLoad: "Moderate",
    lessonsCompleted: 14,
    studyTime: "2h 45m",
    mood: "Calm & Focused",
  };

  return (
    <div className="min-h-screen bg-[#fdf2f2] flex">

      {/* SIDEBAR */}
      <div className="w-[220px] bg-[#f9e3e3] p-6 hidden lg:flex flex-col justify-between shadow-sm">

        <div>
          <h1 className="text-3xl font-bold text-[#2d1111] mb-10">
            Avenly
          </h1>

          <div className="space-y-3">

            <SidebarItem active text="Dashboard" />
            <SidebarItem text="My Learning" />
            <SidebarItem text="Live Classes" />
            <SidebarItem text="Progress" />
            <SidebarItem text="Focus & Wellbeing" />
            <SidebarItem text="Achievements" />
            <SidebarItem text="Settings" />

          </div>
        </div>

        <button className="text-gray-600 text-sm font-medium">
          Logout
        </button>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-5 md:p-7">

        {/* HEADER */}
        <div className="flex items-center justify-between">

          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#2d1111]">
              Welcome back, {student.name} 👋🏻
            </h1>

            <p className="text-gray-600 mt-2 text-sm md:text-base">
              Your personalized neurodiverse learning space is optimized for focus and retention today.
            </p>
          </div>

          <div className="w-20 h-20 rounded-3xl bg-[#ffdede] flex items-center justify-center text-4xl shadow-sm">
            👾
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-6">

          <DashboardCard
            icon={<Target size={28} />}
            title="Focus Score"
            value={`${student.focus}%`}
            subtitle="Great focus today! 🎯"
          />

          <DashboardCard
            icon={<Brain size={28} />}
            title="Cognitive Load"
            value={student.cognitiveLoad}
            subtitle="You're doing well."
          />

          <DashboardCard
            icon={<Clock3 size={28} />}
            title="Study Time"
            value={student.studyTime}
            subtitle="Keep going strong!"
          />

          <DashboardCard
            icon={<BookOpen size={28} />}
            title="Lessons Completed"
            value={student.lessonsCompleted}
            subtitle="Keep it up! 🚀"
          />
        </div>

        {/* LOWER */}
        <div className="grid lg:grid-cols-2 gap-5 mt-6">

          {/* RECOMMENDATIONS */}
          <div className="bg-white rounded-[28px] p-6 shadow-sm border border-[#f3dede]">

            <h2 className="text-xl md:text-2xl font-bold text-[#2d1111] mb-5">
              Personalized Recommendations
            </h2>

            <div className="space-y-3">

              <RecommendationCard
                icon={<Clock3 size={18} />}
                bg="bg-[#ffe8e8]"
              >
                Take a 10-minute break after your next session.
              </RecommendationCard>

              <RecommendationCard
                icon={<Headphones size={18} />}
                bg="bg-[#f7ebff]"
              >
                Audio-assisted learning may improve retention today.
              </RecommendationCard>

              <RecommendationCard
                icon={<Moon size={18} />}
                bg="bg-[#eaf8ea]"
              >
                Your peak focus time is between 6 PM – 8 PM.
              </RecommendationCard>

            </div>
          </div>

          {/* EMOTIONAL */}
          <div className="bg-white rounded-[28px] p-6 shadow-sm border border-[#f3dede]">

            <div className="flex items-center gap-4">

              <div className="bg-[#ffe3e3] p-3 rounded-2xl">
                <Smile className="text-pink-500" size={30} />
              </div>

              <div>
                <h2 className="text-xl md:text-2xl font-bold text-[#2d1111]">
                  Emotional State
                </h2>

                <p className="text-sm md:text-base text-gray-600 mt-1">
                  {student.mood}
                </p>
              </div>
            </div>

            <div className="mt-7">

              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">

                <div className="bg-pink-400 h-full w-[78%] rounded-full"></div>

              </div>

              <p className="text-gray-500 mt-3 text-sm">
                Stress level is currently low.
              </p>
            </div>
          </div>
        </div>

        {/* TOOLS */}
        <div className="bg-white rounded-[28px] p-6 shadow-sm border border-[#f3dede] mt-6">

          <h2 className="text-xl md:text-2xl font-bold text-[#2d1111] mb-5">
            Accessibility Tools
          </h2>

          <div className="flex flex-wrap gap-3">

            <ToolButton>Dyslexia Mode</ToolButton>
            <ToolButton>Focus Mode</ToolButton>
            <ToolButton>Audio Learning</ToolButton>
            <ToolButton>Reduced Distractions</ToolButton>

          </div>
        </div>

      </div>
    </div>
  );
}

/* CARD */
function DashboardCard({ icon, title, value, subtitle }) {
  return (
    <div className="bg-white rounded-[24px] p-5 shadow-sm border border-[#f3dede]">

      <div className="w-14 h-14 rounded-2xl bg-[#ffe3e3] flex items-center justify-center text-pink-500">
        {icon}
      </div>

      <h3 className="text-base font-medium text-gray-700 mt-4">
        {title}
      </h3>

      <p className="text-3xl font-bold text-[#2d1111] mt-1">
        {value}
      </p>

      <p className="text-gray-500 mt-2 text-sm">
        {subtitle}
      </p>
    </div>
  );
}

/* RECOMMENDATION */
function RecommendationCard({ children, bg, icon }) {
  return (
    <div className={`${bg} rounded-2xl p-4 flex items-center gap-3 text-sm text-[#2d1111]`}>

      <div className="text-pink-500">
        {icon}
      </div>

      {children}
    </div>
  );
}

/* TOOL BUTTON */
function ToolButton({ children }) {
  return (
    <button className="bg-[#ffe3e3] text-[#b94b5f] px-5 py-2 rounded-2xl text-sm font-semibold hover:scale-105 transition">
      {children}
    </button>
  );
}

/* SIDEBAR */
function SidebarItem({ text, active }) {
  return (
    <div
      className={`px-4 py-3 rounded-2xl text-sm font-medium cursor-pointer transition ${
        active
          ? "bg-[#ffdede] text-[#d14d61]"
          : "text-gray-700 hover:bg-[#ffecec]"
      }`}
    >
      {text}
    </div>
  );
}