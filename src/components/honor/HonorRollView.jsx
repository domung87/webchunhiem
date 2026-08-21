import React from "react";
import { Trophy, Crown, Sparkles, Award, Star, Flame, Rocket, HeartHandshake } from "lucide-react";

export default function HonorRollView({ students, classConfig }) {
  // Sort students by week points
  const sortedStudents = [...students].sort(
    (a, b) => b.weekPoints - a.weekPoints || b.totalPoints - a.totalPoints
  );

  const top1 = sortedStudents[0];
  const top2 = sortedStudents[1];
  const top3 = sortedStudents[2];

  const honorThreshold = classConfig.honorThreshold || 70;
  const honorQualifiedStudents = students.filter((s) => s.totalPoints >= honorThreshold);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="gradient-banner rounded-3xl p-6 text-white shadow-card relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold text-amber-200 mb-2 border border-white/20">
              <Trophy className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span>BẢNG VÀNG TUYÊN DƯƠNG TUẦN {classConfig.currentWeek}</span>
            </div>
            <h2 className="text-2xl font-black">Vinh Danh Học Sinh Xuất Sắc {classConfig.className || "Lớp 6A1"}</h2>
            <p className="text-sm text-blue-100 mt-1 max-w-xl">
              Tôn vinh những cố gắng không ngừng nghỉ, tinh thần học tập tích cực và lòng nhân ái.
            </p>
          </div>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        {/* HẠNG 2 */}
        {top2 && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft text-center flex flex-col justify-between relative order-2 md:order-1 mt-0 md:mt-6">
            <span className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-extrabold text-sm flex items-center justify-center mx-auto mb-3">
              #2
            </span>
            <div className={`w-20 h-20 rounded-3xl ${top2.avatarColor} text-white font-black text-2xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
              {top2.initials}
            </div>
            <h3 className="font-black text-slate-800 text-lg">{top2.fullName}</h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Tổ {top2.group} • {top2.role}</p>

            <div className="my-3 inline-flex items-center justify-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold border border-blue-100">
              <Rocket className="w-3.5 h-3.5" />
              <span>Tiến bộ nổi bật 🚀</span>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Điểm tuần</span>
              <span className="font-black text-brand-600 text-lg">{top2.weekPoints}</span>
            </div>
          </div>
        )}

        {/* HẠNG 1 (PODIUM MAIN) */}
        {top1 && (
          <div className="bg-gradient-to-b from-amber-500 to-amber-600 text-white rounded-3xl p-6 shadow-2xl text-center flex flex-col justify-between relative order-1 md:order-2 border-2 border-amber-300 scale-105">
            <Crown className="w-12 h-12 text-amber-200 mx-auto animate-bounce mb-1 fill-amber-200" />
            <span className="w-9 h-9 rounded-full bg-white text-amber-600 font-black text-base flex items-center justify-center mx-auto mb-3 shadow-md">
              #1
            </span>
            <div className={`w-24 h-24 rounded-3xl ${top1.avatarColor} text-white font-black text-3xl flex items-center justify-center mx-auto mb-3 shadow-2xl border-4 border-white/40`}>
              {top1.initials}
            </div>
            <h3 className="font-black text-2xl text-white">{top1.fullName}</h3>
            <p className="text-xs text-amber-100 font-semibold mt-0.5">Tổ {top1.group} • {top1.role}</p>

            <div className="my-3 inline-flex items-center justify-center gap-1.5 px-4 py-1.5 bg-white text-amber-800 rounded-full text-xs font-extrabold shadow-md">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>Ngôi sao rạng rỡ nhất 🌟</span>
            </div>

            <div className="pt-3 border-t border-white/20 flex items-center justify-between text-xs">
              <span className="text-amber-100 font-medium">Điểm tuần dẫn đầu</span>
              <span className="font-black text-white text-2xl">{top1.weekPoints}</span>
            </div>
          </div>
        )}

        {/* HẠNG 3 */}
        {top3 && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft text-center flex flex-col justify-between relative order-3 md:order-3 mt-0 md:mt-6">
            <span className="w-8 h-8 rounded-full bg-amber-700 text-white font-extrabold text-sm flex items-center justify-center mx-auto mb-3">
              #3
            </span>
            <div className={`w-20 h-20 rounded-3xl ${top3.avatarColor} text-white font-black text-2xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
              {top3.initials}
            </div>
            <h3 className="font-black text-slate-800 text-lg">{top3.fullName}</h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Tổ {top3.group} • {top3.role}</p>

            <div className="my-3 inline-flex items-center justify-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-100">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Người bạn tích cực 🤝</span>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Điểm tuần</span>
              <span className="font-black text-brand-600 text-lg">{top3.weekPoints}</span>
            </div>
          </div>
        )}
      </div>

      {/* Honor Qualified List (>= 70 Pts) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <span>Danh sách đạt Mốc Vinh Danh (≥ {honorThreshold} điểm tổng tích lũy)</span>
          </h3>
          <span className="text-xs font-bold bg-amber-50 text-amber-700 px-3 py-1 rounded-full border border-amber-200">
            {honorQualifiedStudents.length} học sinh đạt mốc
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {honorQualifiedStudents.map((s) => (
            <div key={s.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl ${s.avatarColor} text-white font-bold text-xs flex items-center justify-center`}>
                  {s.initials}
                </div>
                <div>
                  <h5 className="font-bold text-slate-800 text-xs">{s.fullName}</h5>
                  <span className="text-[10px] text-slate-400">Tổ {s.group}</span>
                </div>
              </div>
              <span className="text-xs font-black text-amber-600">{s.totalPoints}đ</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
