import React from "react";
import {
  Sparkles,
  Users,
  Award,
  TrendingUp,
  Crown,
  CalendarCheck2,
  PlusCircle,
  Dices,
  Gift,
  ArrowRight,
  Flame,
  ChevronDown,
} from "lucide-react";

import WelcomeBannerModal from "./WelcomeBannerModal";

export default function DashboardView({
  teacher,
  classConfig,
  setClassConfig,
  students,
  activities,
  setActiveTab,
}) {
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState(false);
  // 1. Greeting by VN Time
  const getVnGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) return "Chào buổi sáng 🌅";
    if (hour >= 11 && hour < 14) return "Chào buổi trưa ☀️";
    if (hour >= 14 && hour < 18) return "Chào buổi chiều 🌤️";
    return "Chào buổi tối 🌙";
  };

  // 2. Stats calculation
  const totalStudents = students.length;
  const totalAccumulatedPoints = students.reduce((acc, s) => acc + s.totalPoints, 0);
  const totalWeekPoints = students.reduce((acc, s) => acc + s.weekPoints, 0);

  // Group Leader calculation
  const groupScores = {};
  students.forEach((s) => {
    groupScores[s.group] = (groupScores[s.group] || 0) + s.weekPoints;
  });
  let leadingGroup = 1;
  let maxGroupScore = -1;
  Object.keys(groupScores).forEach((g) => {
    if (groupScores[g] > maxGroupScore) {
      maxGroupScore = groupScores[g];
      leadingGroup = g;
    }
  });

  // Top 4 Students Leaderboard
  const top4Students = [...students]
    .sort((a, b) => b.weekPoints - a.weekPoints || b.totalPoints - a.totalPoints)
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Banner Component */}
      <div className="gradient-banner rounded-3xl p-6 text-white shadow-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-semibold text-blue-100 mb-2 border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>{getVnGreeting()}, {teacher.fullName}!</span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              {classConfig.schoolName} — {classConfig.className}
            </h2>
            <p className="text-sm text-blue-100 mt-1 max-w-xl font-light">
              Một lớp học tích cực được tạo nên từ những hành động nhỏ mỗi ngày. Hãy cùng biến mọi nỗ lực thành niềm vui và sự vinh danh!
            </p>

            <button
              onClick={() => setIsWelcomeModalOpen(true)}
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-black text-xs rounded-xl shadow-lg shadow-amber-500/20 transition transform hover:scale-105"
            >
              <Sparkles className="w-4 h-4 fill-current" />
              <span>🎉 Trình chiếu Maket Chào Năm Học Mới</span>
            </button>
          </div>

          <div className="bg-white/15 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-right min-w-[210px] shadow-inner">
            <span className="text-xs text-blue-200 font-semibold block mb-1">
              Chọn tuần học (1 – 35)
            </span>
            <div className="relative inline-block w-full">
              <select
                value={classConfig.currentWeek || 1}
                onChange={(e) =>
                  setClassConfig &&
                  setClassConfig({ ...classConfig, currentWeek: Number(e.target.value) })
                }
                className="w-full bg-white/20 hover:bg-white/30 text-white font-black text-xl py-1.5 pl-3 pr-8 rounded-xl border border-white/30 focus:outline-none focus:ring-2 focus:ring-amber-300 cursor-pointer text-right appearance-none transition"
              >
                {Array.from({ length: 35 }, (_, i) => i + 1).map((weekNum) => (
                  <option key={weekNum} value={weekNum} className="text-slate-800 font-bold bg-white text-base">
                    Tuần {weekNum}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-white absolute right-2.5 top-3 pointer-events-none" />
            </div>
            <p className="text-[11px] text-blue-100 mt-1 font-light">Mốc: {classConfig.startDate}</p>
          </div>
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Sĩ số */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500">Sĩ số lớp học</p>
            <h3 className="text-2xl font-black text-slate-800 mt-1">{totalStudents} <span className="text-xs font-normal text-slate-400">học sinh</span></h3>
            <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
              <span>✅ 100% Đang học tập</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-brand-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: Tổng điểm tích lũy */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500">Tổng điểm tích lũy</p>
            <h3 className="text-2xl font-black text-brand-600 mt-1">{totalAccumulatedPoints} <span className="text-xs font-normal text-slate-400">điểm</span></h3>
            <p className="text-[11px] text-brand-600 font-semibold mt-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Toàn bộ hoạt động</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Điểm tuần */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500">Điểm thi đua tuần này</p>
            <h3 className="text-2xl font-black text-amber-500 mt-1">{totalWeekPoints} <span className="text-xs font-normal text-slate-400">điểm</span></h3>
            <p className="text-[11px] text-amber-600 font-semibold mt-1">
              Tuần {classConfig.currentWeek} hiện tại
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center">
            <Flame className="w-6 h-6" />
          </div>
        </div>

        {/* Card 4: Tổ dẫn đầu */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500">Tổ dẫn đầu tuần</p>
            <h3 className="text-2xl font-black text-purple-600 mt-1">Tổ {leadingGroup}</h3>
            <p className="text-[11px] text-purple-600 font-semibold mt-1">
              {maxGroupScore} điểm tuần
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Crown className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* 4 Quick Action Shortcuts */}
      <div>
        <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">
          Phím tắt thao tác nhanh
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <button
            onClick={() => setActiveTab("attendance")}
            className="p-4 bg-white hover:bg-brand-50 border border-slate-200 hover:border-brand-300 rounded-2xl shadow-soft transition text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-brand-600 flex items-center justify-center mb-2 group-hover:scale-110 transition">
              <CalendarCheck2 className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-sm">Điểm danh ngay</h4>
            <p className="text-xs text-slate-500 mt-0.5">Cập nhật chuyên cần</p>
          </button>

          <button
            onClick={() => setActiveTab("garden")}
            className="p-4 bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-2xl shadow-soft transition text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-2 group-hover:scale-110 transition">
              <PlusCircle className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-sm">Cộng / Trừ điểm</h4>
            <p className="text-xs text-slate-500 mt-0.5">Ghi nhận hành vi tốt</p>
          </button>

          <button
            onClick={() => setActiveTab("wheel")}
            className="p-4 bg-white hover:bg-purple-50 border border-slate-200 hover:border-purple-300 rounded-2xl shadow-soft transition text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-2 group-hover:scale-110 transition">
              <Dices className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-sm">Gọi ngẫu nhiên</h4>
            <p className="text-xs text-slate-500 mt-0.5">Vòng quay lớp học</p>
          </button>

          <button
            onClick={() => setActiveTab("rewards")}
            className="p-4 bg-white hover:bg-amber-50 border border-slate-200 hover:border-amber-300 rounded-2xl shadow-soft transition text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-2 group-hover:scale-110 transition">
              <Gift className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-sm">Đổi phần thưởng</h4>
            <p className="text-xs text-slate-500 mt-0.5">Gamification quà tặng</p>
          </button>
        </div>
      </div>

      {/* Top 4 Leaderboard & Recent Activities Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top 4 Leaderboard (2 Cols) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-100 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-500" />
                <span>Top 4 Học sinh dẫn đầu tuần này</span>
              </h3>
              <p className="text-xs text-slate-500">Tuyên dương thành tích xuất sắc nhất {classConfig.className || "Lớp 6A1"}</p>
            </div>
            <button
              onClick={() => setActiveTab("honor")}
              className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
            >
              <span>Xem Bảng vàng</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {top4Students.map((s, idx) => (
              <div
                key={s.id}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-200 transition"
              >
                <div className="relative">
                  <div className={`w-12 h-12 rounded-2xl ${s.avatarColor} text-white font-bold flex items-center justify-center text-sm shadow-md`}>
                    {s.initials}
                  </div>
                  <span className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-amber-400 text-slate-900 font-extrabold text-xs flex items-center justify-center border-2 border-white shadow-xs">
                    #{idx + 1}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-800 text-sm truncate">{s.fullName}</h4>
                  <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500">
                    <span className="bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-medium text-[10px]">Tổ {s.group}</span>
                    <span>• {s.role}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-base font-black text-brand-600">{s.weekPoints}</span>
                  <span className="text-[10px] text-slate-400 block font-medium">điểm tuần</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity Log Timeline (1 Col) */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft">
          <h3 className="font-bold text-slate-800 text-base mb-3">Hoạt động gần nhất</h3>
          <div className="space-y-3.5">
            {activities.slice(0, 4).map((act) => (
              <div key={act.id} className="flex items-start gap-3 text-xs border-b border-slate-100 pb-3 last:border-none last:pb-0">
                <span className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 font-bold ${
                  act.type === "POSITIVE" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                }`}>
                  {act.points > 0 ? `+${act.points}` : act.points}
                </span>
                <div>
                  <h5 className="font-bold text-slate-800">{act.studentName}</h5>
                  <p className="text-slate-600 font-normal">{act.title}</p>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">{act.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Welcome Banner Modal */}
      {isWelcomeModalOpen && (
        <WelcomeBannerModal
          teacher={teacher}
          classConfig={classConfig}
          onClose={() => setIsWelcomeModalOpen(false)}
        />
      )}
    </div>
  );
}
