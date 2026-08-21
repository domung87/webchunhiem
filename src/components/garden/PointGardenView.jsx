import React, { useState } from "react";
import CustomCategoryModal from "./CustomCategoryModal";
import { audioService } from "../../services/audioService";
import {
  Flower2,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  Settings,
  Sparkles,
  Search,
  CheckCircle2,
  History,
} from "lucide-react";

export default function PointGardenView({
  students,
  setStudents,
  categories,
  setCategories,
  activities,
  setActivities,
  classConfig,
}) {
  const [selectedStudentIds, setSelectedStudentIds] = useState([]);
  const [activeGroupFilter, setActiveGroupFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  // Group filter & Search
  const filteredStudents = students.filter((s) => {
    const matchesGroup = activeGroupFilter === "ALL" || s.group === Number(activeGroupFilter);
    const matchesSearch = s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || s.code.includes(searchQuery);
    return matchesGroup && matchesSearch;
  });

  // Toggle Single Student Selection
  const toggleStudentSelect = (id) => {
    setSelectedStudentIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Select All Filtered Students
  const handleSelectAll = () => {
    const allFilteredIds = filteredStudents.map((s) => s.id);
    setSelectedStudentIds(allFilteredIds);
  };

  // Clear Selection
  const handleClearSelection = () => {
    setSelectedStudentIds([]);
  };

  // Apply Point Category to Selected Students
  const handleApplyPoint = (cat) => {
    if (selectedStudentIds.length === 0) return;

    // Play Audio sound effect
    audioService.playPointSound(cat.points > 0);

    const nowStr = new Date().toISOString().replace("T", " ").substring(0, 19);

    // Create Activity Logs
    const newLogs = [];
    const updatedStudents = students.map((s) => {
      if (selectedStudentIds.includes(s.id)) {
        const newTotal = Math.max(0, s.totalPoints + cat.points);
        const newWeek = Math.max(0, s.weekPoints + cat.points);
        const newStreak = cat.points > 0 ? s.streakDays + 1 : Math.max(0, s.streakDays - 1);

        newLogs.push({
          id: `act-${Date.now()}-${s.id}`,
          studentId: s.id,
          studentName: s.fullName,
          type: cat.type,
          title: cat.title,
          points: cat.points,
          timestamp: nowStr,
        });

        return {
          ...s,
          totalPoints: newTotal,
          weekPoints: newWeek,
          streakDays: newStreak,
        };
      }
      return s;
    });

    setStudents(updatedStudents);
    setActivities([...newLogs, ...activities]);
    setSelectedStudentIds([]);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Vườn Điểm Tốt — Ghi Nhận Hành Vi Tích Cực</span>
          </div>
          <h2 className="text-xl font-black text-slate-800">
            Cộng / Trừ điểm học sinh ({selectedStudentIds.length} đã chọn)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Chọn 1 hoặc nhiều học sinh cùng lúc, sau đó chọn tiêu chí điểm để ghi nhận tức thì.
          </p>
        </div>

        <button
          onClick={() => setIsCategoryModalOpen(true)}
          className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition flex items-center gap-2"
        >
          <Settings className="w-4 h-4" />
          <span>Tùy chỉnh danh mục điểm</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Student Selector Grid */}
        <div className="lg:col-span-2 space-y-4">
          {/* Controls bar */}
          <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={handleSelectAll}
                className="px-3 py-1.5 bg-brand-50 text-brand-600 font-bold text-xs rounded-xl hover:bg-brand-100 transition"
              >
                Chọn tất cả ({filteredStudents.length})
              </button>
              <button
                onClick={handleClearSelection}
                className="px-3 py-1.5 bg-slate-100 text-slate-600 font-bold text-xs rounded-xl hover:bg-slate-200 transition"
              >
                Bỏ chọn
              </button>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">
              <button
                onClick={() => setActiveGroupFilter("ALL")}
                className={`px-3 py-1 rounded-lg text-xs font-bold ${
                  activeGroupFilter === "ALL" ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600"
                }`}
              >
                Tất cả
              </button>
              {[1, 2, 3, 4].map((g) => (
                <button
                  key={g}
                  onClick={() => setActiveGroupFilter(String(g))}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${
                    activeGroupFilter === String(g) ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  Tổ {g}
                </button>
              ))}
            </div>
          </div>

          {/* Student Grid Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {filteredStudents.map((std) => {
              const isSelected = selectedStudentIds.includes(std.id);
              return (
                <div
                  key={std.id}
                  onClick={() => toggleStudentSelect(std.id)}
                  className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-center gap-3 relative ${
                    isSelected
                      ? "bg-brand-50 border-brand-500 ring-2 ring-brand-500/20 shadow-md"
                      : "bg-white border-slate-100 hover:border-slate-300"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl ${std.avatarColor} text-white font-bold text-xs flex items-center justify-center`}>
                    {std.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-slate-800 text-xs truncate">{std.fullName}</h5>
                    <span className="text-[10px] text-slate-400">Tổ {std.group} • {std.weekPoints}đ</span>
                  </div>

                  {isSelected && (
                    <CheckCircle2 className="w-5 h-5 text-brand-600 absolute top-2 right-2" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Col: Point Actions & Categories */}
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-soft">
            <h3 className="font-bold text-slate-800 text-base mb-1">Danh mục Cộng / Trừ Điểm</h3>
            <p className="text-xs text-slate-500 mb-4">
              {selectedStudentIds.length === 0
                ? "⚠️ Vui lòng chọn ít nhất 1 học sinh ở bên trái"
                : `Đang chọn ${selectedStudentIds.length} học sinh`}
            </p>

            <div className="space-y-2.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  disabled={selectedStudentIds.length === 0}
                  onClick={() => handleApplyPoint(cat)}
                  className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition ${
                    selectedStudentIds.length === 0
                      ? "opacity-50 cursor-not-allowed bg-slate-50 border-slate-200"
                      : cat.points > 0
                      ? "bg-emerald-50/60 hover:bg-emerald-100/80 border-emerald-200 text-emerald-900"
                      : "bg-rose-50/60 hover:bg-rose-100/80 border-rose-200 text-rose-900"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{cat.icon}</span>
                    <span className="font-bold text-xs">{cat.title}</span>
                  </div>
                  <span className={`px-2.5 py-1 rounded-xl text-xs font-black ${
                    cat.points > 0 ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
                  }`}>
                    {cat.points > 0 ? `+${cat.points}` : cat.points}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Category Management Modal */}
      {isCategoryModalOpen && (
        <CustomCategoryModal
          categories={categories}
          onSaveCategories={setCategories}
          onClose={() => setIsCategoryModalOpen(false)}
        />
      )}
    </div>
  );
}
