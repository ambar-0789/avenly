import {
  Brain,
  AlertTriangle,
  Smile,
  Users,
  Activity,
} from "lucide-react";
import { Link } from "react-router-dom";
import BlobMini from "../components/BlobMini";

export default function TeacherMonitoringDashboard() {

  const students = [
    {
      name: "Aarav",
      attention: 84,
      emotion: "Happy",
      distracted: false,
    },

    {
      name: "Riya",
      attention: 42,
      emotion: "Tired",
      distracted: true,
    },

    {
      name: "Kabir",
      attention: 76,
      emotion: "Focused",
      distracted: false,
    },

    {
      name: "Anaya",
      attention: 58,
      emotion: "Neutral",
      distracted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#fdf2f2] flex">

      {/* SIDEBAR */}

      <div className="w-[220px] bg-[#f9e3e3] p-6 hidden lg:flex flex-col justify-between shadow-sm">

        <div>

          <Link to="/" className="flex items-center gap-3 mb-10">
            <BlobMini size={34} />
            <h1 className="text-3xl font-bold text-[#2d1111]">Avenly</h1>
          </Link>

          <div className="space-y-3">

            <SidebarItem active text="Teacher Dashboard" />
            <SidebarItem text="Live Monitoring" />
            <SidebarItem text="Class Analytics" />
            <SidebarItem text="Student Insights" />
            <SidebarItem text="Reports" />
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
              Teacher Monitoring Dashboard 👩‍🏫
            </h1>

            <p className="text-gray-600 mt-2 text-sm md:text-base">
              Real-time classroom AI analytics and student engagement tracking.
            </p>

          </div>

          <div className="w-20 h-20 rounded-3xl bg-[#ffdede] flex items-center justify-center">
            <Users size={34} className="text-pink-500" />
          </div>
        </div>

        {/* TOP STATS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-6">

          <StatCard
            icon={<Activity size={28} />}
            title="Active Students"
            value="24"
            subtitle="Currently learning"
          />

          <StatCard
            icon={<Brain size={28} />}
            title="Average Focus"
            value="72%"
            subtitle="Class engagement"
          />

          <StatCard
            icon={<Smile size={28} />}
            title="Positive Mood"
            value="81%"
            subtitle="Emotion analysis"
          />

          <StatCard
            icon={<AlertTriangle size={28} />}
            title="Distracted"
            value="3"
            subtitle="Need teacher attention"
          />
        </div>

        {/* STUDENT MONITORING */}

        <div className="mt-8">

          <h2 className="text-2xl font-bold text-[#2d1111] mb-5">
            Live Student Monitoring
          </h2>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">

            {students.map((student, index) => (

              <div
                key={index}
                className="bg-white rounded-[26px] p-6 border border-[#f3dede] shadow-sm"
              >

                <div className="flex items-center justify-between">

                  <h3 className="text-xl font-bold text-[#2d1111]">
                    {student.name}
                  </h3>

                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      student.distracted
                        ? "bg-red-100 text-red-500"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {student.distracted
                      ? "Distracted"
                      : "Focused"}
                  </div>
                </div>

                {/* ATTENTION */}

                <div className="mt-5">

                  <div className="flex justify-between mb-2">

                    <span className="text-gray-600 text-sm">
                      Attention Score
                    </span>

                    <span className="font-semibold text-[#d14d61]">
                      {student.attention}%
                    </span>

                  </div>

                  <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">

                    <div
                      className="bg-pink-400 h-full rounded-full"
                      style={{
                        width: `${student.attention}%`,
                      }}
                    ></div>
                  </div>
                </div>

                {/* EMOTION */}

                <div className="mt-5">

                  <p className="text-sm text-gray-500 mb-2">
                    Current Emotion
                  </p>

                  <div className="inline-block bg-[#ffe3e3] text-[#d14d61] px-4 py-2 rounded-full text-sm font-medium">
                    {student.emotion}
                  </div>
                </div>

                {/* AI INSIGHT */}

                <div className="mt-5 bg-[#fff5f5] p-4 rounded-2xl">

                  <p className="text-sm text-gray-700 leading-6">

                    {student.distracted
                      ? "AI detected reduced engagement. Teacher intervention recommended."
                      : "Student is actively engaged and responding well."}

                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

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

function StatCard({
  icon,
  title,
  value,
  subtitle,
}) {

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
