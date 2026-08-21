import React from "react";
import {
  ShieldCheck,
  LayoutDashboard,
  Users,
  Flower2,
  BarChart3,
  Gift,
  Dices,
  CalendarCheck2,
  Trophy,
  Link,
  HelpCircle,
  Settings,
  LogOut,
  ChevronDown,
} from "lucide-react";

export default function Sidebar({
  activeTab,
  setActiveTab,
  teacher,
  classConfig,
  onOpenAuthModal,
}) {
  const mainNav = [
    { id: "dashboard", label: "Tổng quan", icon: LayoutDashboard },
    { id: "students", label: "Học sinh", icon: Users },
    { id: "garden", label: "Vườn điểm tốt", icon: Flower2 },
    { id: "competition", label: "Thi đua tổ", icon: BarChart3 },
    { id: "rewards", label: "Đổi thưởng", icon: Gift },
    { id: "wheel", label: "Gọi tên vui", icon: Dices },
    { id: "attendance", label: "Chuyên cần", icon: CalendarCheck2 },
    { id: "honor", label: "Vinh danh", icon: Trophy },
  ];

  const connectNav = [
    { id: "parent", label: "Cổng phụ huynh", icon: Link },
    { id: "help", label: "Trợ giúp", icon: HelpCircle },
    { id: "management", label: "Quản lý lớp", icon: Settings },
  ];

  return (
    <aside className="w-72 bg-white border-r border-slate-100 flex flex-col justify-between p-4 shrink-0 shadow-sm min-h-screen">
      <div>
        {/* Logo & School Header */}
        <div className="flex items-center gap-3 p-3 bg-brand-50/60 rounded-2xl mb-4 border border-brand-100/50">
          <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 text-sm leading-snug">
              {classConfig.schoolName || "Trường THCS Khánh Hà"}
            </h1>
            <p className="text-xs font-medium text-brand-600">Trợ lý chủ nhiệm</p>
          </div>
        </div>

        {/* Current Class Selector Pill */}
        <div className="bg-brand-600 text-white rounded-2xl p-3.5 shadow-lg shadow-brand-600/25 mb-6 cursor-pointer hover:bg-brand-700 transition">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold bg-white/20 px-2 py-0.5 rounded-lg border border-white/20">
                5/4
              </span>
              <div>
                <h3 className="font-bold text-sm leading-none">{classConfig.className || "Lớp 5A4"}</h3>
                <p className="text-[11px] text-blue-100 mt-1 font-light">
                  Năm học: {classConfig.academicYear || "2026-2027"}
                </p>
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-white/80" />
          </div>
        </div>

        {/* Navigation Group 1: QUẢN LÝ LỚP */}
        <div className="mb-6">
          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
            QUẢN LÝ LỚP
          </h4>
          <nav className="space-y-1">
            {mainNav.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-brand-600 text-white shadow-md shadow-brand-600/20 font-semibold"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Navigation Group 2: KẾT NỐI */}
        <div>
          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
            KẾT NỐI
          </h4>
          <nav className="space-y-1">
            {connectNav.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-brand-600 text-white shadow-md shadow-brand-600/20 font-semibold"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Teacher Profile Footer Pill */}
      <div className="pt-4 border-t border-slate-100 mt-auto">
        <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-600 text-white font-bold flex items-center justify-center text-xs shadow-sm">
              {teacher.avatar || "CM"}
            </div>
            <div className="max-w-[120px] overflow-hidden">
              <h4 className="text-xs font-bold text-slate-800 truncate">{teacher.fullName}</h4>
              <p className="text-[10px] text-slate-500 truncate">{teacher.title}</p>
            </div>
          </div>
          <button
            onClick={onOpenAuthModal}
            title="Đăng xuất / Xác minh lại"
            className="p-1.5 hover:bg-slate-200 text-slate-500 hover:text-slate-800 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
