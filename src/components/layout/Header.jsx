import React from "react";
import { Search, Bell, ShieldCheck } from "lucide-react";

export default function Header({
  activeTabLabel,
  schoolName,
  className,
  searchQuery,
  setSearchQuery,
  teacher,
  onOpenAuthModal,
}) {
  return (
    <header className="h-16 bg-white border-b border-slate-100 px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      {/* Left: Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
        <span className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md font-semibold">
          {schoolName || "Trường THCS Khánh Hà"}
        </span>
        <span>/</span>
        <span className="text-brand-600 font-bold">{activeTabLabel}</span>
      </div>

      {/* Center & Right Actions */}
      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="relative w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm học sinh, hoạt động..."
            className="w-full pl-9 pr-4 py-2 text-xs font-medium bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>

        {/* Notification Bell */}
        <button className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
        </button>

        {/* Teacher Avatar Pill */}
        <div
          onClick={onOpenAuthModal}
          className="flex items-center gap-2 bg-slate-50 border border-slate-200 hover:border-brand-300 px-3 py-1.5 rounded-full cursor-pointer transition shadow-2xs"
        >
          <div className="w-6 h-6 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center">
            {teacher.avatar || "CM"}
          </div>
          <span className="text-xs font-semibold text-slate-700">{teacher.fullName}</span>
          <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-bold">
            GVCN
          </span>
        </div>
      </div>
    </header>
  );
}
