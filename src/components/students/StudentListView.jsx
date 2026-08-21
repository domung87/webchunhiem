import React, { useState } from "react";
import StudentCard from "./StudentCard";
import StudentDetailModal from "./StudentDetailModal";
import { Search, Filter, Users, UserPlus } from "lucide-react";

export default function StudentListView({
  students,
  activities,
  classConfig,
  teacher,
  searchQuery,
  setSearchQuery,
  setActiveTab,
}) {
  const [selectedGroup, setSelectedGroup] = useState("ALL");
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Group options from 1 to totalGroups
  const groupNumbers = Array.from({ length: classConfig.totalGroups || 4 }, (_, i) => i + 1);

  // Filter students by Group & Search Query
  const filteredStudents = students.filter((s) => {
    const matchesGroup = selectedGroup === "ALL" || s.group === Number(selectedGroup);
    const matchesSearch =
      s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.code.includes(searchQuery) ||
      s.role.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-brand-600 mb-1">
            <span className="bg-brand-50 px-2.5 py-0.5 rounded-full border border-brand-200">
              Lớp Hạnh Phúc
            </span>
            <span>•</span>
            <span>{teacher.fullName} ({teacher.title})</span>
          </div>
          <h2 className="text-xl font-black text-slate-800">
            Danh sách Học sinh {classConfig.className || "Lớp 6A1"} ({filteredStudents.length}/{students.length})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Bấm vào bất kỳ thẻ học sinh nào để xem chi tiết lịch sử điểm, chuỗi ngày tốt và điểm mạnh.
          </p>
        </div>

        <button
          onClick={() => setActiveTab("management")}
          className="bg-brand-600 hover:bg-brand-700 text-white font-bold px-4 py-2.5 rounded-xl shadow-md shadow-brand-500/20 transition flex items-center gap-2 text-xs"
        >
          <UserPlus className="w-4 h-4" />
          <span>Thêm / Quản lý học sinh</span>
        </button>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-100 shadow-soft">
        {/* Group Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedGroup("ALL")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              selectedGroup === "ALL"
                ? "bg-brand-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Tất cả cả lớp
          </button>
          {groupNumbers.map((gNum) => (
            <button
              key={gNum}
              onClick={() => setSelectedGroup(String(gNum))}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                selectedGroup === String(gNum)
                  ? "bg-brand-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              Tổ {gNum}
            </button>
          ))}
        </div>

        {/* Search Bar Input */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên, SBD..."
            className="w-full pl-9 pr-3 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Student Cards Grid */}
      {filteredStudents.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-100">
          <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h4 className="font-bold text-slate-700 text-base">Không tìm thấy học sinh phù hợp</h4>
          <p className="text-xs text-slate-500 mt-1">Thử thay đổi từ khóa tìm kiếm hoặc chọn tổ khác.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredStudents.map((std) => (
            <StudentCard
              key={std.id}
              student={std}
              onClick={() => setSelectedStudent(std)}
            />
          ))}
        </div>
      )}

      {/* Student Detail Profile Modal */}
      <StudentDetailModal
        student={selectedStudent}
        activities={activities}
        onClose={() => setSelectedStudent(null)}
      />
    </div>
  );
}
