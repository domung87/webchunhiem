import React, { useState } from "react";
import { BarChart3, Trophy, Crown, Users, TrendingUp } from "lucide-react";

export default function GroupCompetitionView({ students, classConfig, setClassConfig }) {
  const [calcMode, setCalcMode] = useState(classConfig.scoreMode || "AVG");

  // Calculate Group Scores based on Total Groups (1-8)
  const totalGroups = classConfig.totalGroups || 4;
  const groupsData = [];

  for (let g = 1; g <= totalGroups; g++) {
    const groupStudents = students.filter((s) => s.group === g);
    const totalScore = groupStudents.reduce((acc, s) => acc + s.weekPoints, 0);
    const avgScore = groupStudents.length > 0 ? (totalScore / groupStudents.length).toFixed(1) : 0;
    
    groupsData.push({
      groupNum: g,
      memberCount: groupStudents.length,
      totalScore,
      avgScore: Number(avgScore),
      displayScore: calcMode === "TOTAL" ? totalScore : Number(avgScore),
    });
  }

  // Sort groups by display score descending
  const sortedGroups = [...groupsData].sort((a, b) => b.displayScore - a.displayScore);
  const maxScore = Math.max(...sortedGroups.map((g) => g.displayScore), 1);

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-brand-600 mb-1">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span>Bảng Xếp Hạng Thi Đua Các Tổ — Tuần {classConfig.currentWeek}</span>
          </div>
          <h2 className="text-xl font-black text-slate-800">
            So sánh thành tích giữa {totalGroups} tổ trong lớp
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Khuyến khích tinh thần làm việc nhóm và hỗ trợ đồng đội cùng tiến bộ.
          </p>
        </div>

        {/* Toggle Calculation Mode */}
        <div className="bg-slate-100 p-1 rounded-2xl flex items-center gap-1 border border-slate-200">
          <button
            onClick={() => setCalcMode("AVG")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              calcMode === "AVG"
                ? "bg-brand-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Điểm TB / học sinh
          </button>
          <button
            onClick={() => setCalcMode("TOTAL")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              calcMode === "TOTAL"
                ? "bg-brand-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Tổng điểm dồn
          </button>
        </div>
      </div>

      {/* Leader Podium Top 3 Groups */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sortedGroups.slice(0, 3).map((group, idx) => (
          <div
            key={group.groupNum}
            className={`p-6 rounded-3xl border shadow-soft relative overflow-hidden flex flex-col justify-between ${
              idx === 0
                ? "bg-gradient-to-b from-amber-500 to-amber-600 text-white border-amber-400"
                : idx === 1
                ? "bg-gradient-to-b from-slate-600 to-slate-700 text-white border-slate-500"
                : "bg-gradient-to-b from-amber-700 to-amber-800 text-white border-amber-600"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center font-extrabold text-sm border border-white/30">
                #{idx + 1}
              </span>
              <Crown className={`w-8 h-8 ${idx === 0 ? "text-amber-200 fill-amber-200 animate-bounce" : "text-white/60"}`} />
            </div>

            <div className="my-4">
              <h3 className="text-2xl font-black">Tổ {group.groupNum}</h3>
              <p className="text-xs text-white/80 mt-0.5">{group.memberCount} thành viên</p>
            </div>

            <div className="pt-3 border-t border-white/20 flex items-center justify-between">
              <span className="text-xs font-semibold text-white/90">
                {calcMode === "AVG" ? "Điểm trung bình" : "Tổng điểm"}
              </span>
              <span className="text-2xl font-black">{group.displayScore}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Bars for All Groups */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-5">
        <h3 className="font-bold text-slate-800 text-base mb-2">Chi tiết điểm số toàn bộ các tổ</h3>

        {sortedGroups.map((g, idx) => {
          const percentage = Math.max(10, Math.min(100, (g.displayScore / maxScore) * 100));
          return (
            <div key={g.groupNum} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-slate-100 text-slate-700 flex items-center justify-center font-extrabold text-[10px]">
                    #{idx + 1}
                  </span>
                  <span className="text-slate-800">Tổ {g.groupNum} ({g.memberCount} học sinh)</span>
                </div>
                <span className="text-brand-600 font-extrabold">{g.displayScore} điểm</span>
              </div>
              <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden p-0.5">
                <div
                  className="bg-brand-600 h-full rounded-full transition-all duration-500 shadow-xs"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
