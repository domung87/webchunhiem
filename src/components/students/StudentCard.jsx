import React from "react";
import { Flame, Star, Award, Shield } from "lucide-react";

export default function StudentCard({ student, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-3xl p-5 border border-slate-100 shadow-soft hover:shadow-card hover:border-brand-300 transition-all cursor-pointer group relative overflow-hidden flex flex-col justify-between"
    >
      {/* Top Banner Ribbon */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] font-bold bg-slate-100 group-hover:bg-brand-50 group-hover:text-brand-600 text-slate-600 px-2.5 py-1 rounded-xl transition">
          Tổ {student.group}
        </span>
        <span className="text-[11px] font-extrabold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-xl">
          {student.role}
        </span>
      </div>

      {/* Main Avatar & Student Info */}
      <div className="flex items-center gap-3.5 mb-4">
        <div className={`w-14 h-14 rounded-2xl ${student.avatarColor} text-white font-black text-lg flex items-center justify-center shadow-md group-hover:scale-105 transition`}>
          {student.initials}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-slate-800 text-base truncate group-hover:text-brand-600 transition">
            {student.fullName}
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">Mã SBD: #{student.code}</p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-center">
        <div className="bg-slate-50 p-2 rounded-xl">
          <span className="text-[10px] text-slate-400 font-medium block">Điểm tuần</span>
          <span className="text-sm font-black text-amber-500">{student.weekPoints}</span>
        </div>
        <div className="bg-slate-50 p-2 rounded-xl">
          <span className="text-[10px] text-slate-400 font-medium block">Tổng tích lũy</span>
          <span className="text-sm font-black text-brand-600">{student.totalPoints}</span>
        </div>
        <div className="bg-slate-50 p-2 rounded-xl">
          <span className="text-[10px] text-slate-400 font-medium block">Ngày tốt</span>
          <span className="text-sm font-black text-rose-500 flex items-center justify-center gap-0.5">
            <Flame className="w-3.5 h-3.5 fill-rose-500" />
            <span>{student.streakDays}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
