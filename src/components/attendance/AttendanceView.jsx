import React from "react";
import { CalendarCheck2, CheckCircle2, Clock, FileText, XCircle, Users } from "lucide-react";

export default function AttendanceView({ students, setStudents, classConfig }) {
  // Update student attendance status
  const handleStatusChange = (studentId, newStatus) => {
    const updated = students.map((s) => (s.id === studentId ? { ...s, attendance: newStatus } : s));
    setStudents(updated);
  };

  // Batch mark all as Present
  const handleMarkAllPresent = () => {
    const updated = students.map((s) => ({ ...s, attendance: "PRESENT" }));
    setStudents(updated);
  };

  // Stats calculation
  const presentCount = students.filter((s) => s.attendance === "PRESENT").length;
  const lateCount = students.filter((s) => s.attendance === "LATE").length;
  const excusedCount = students.filter((s) => s.attendance === "EXCUSED").length;
  const unexcusedCount = students.filter((s) => s.attendance === "UNEXCUSED").length;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-brand-600 mb-1">
            <CalendarCheck2 className="w-4 h-4" />
            <span>Điểm Danh Chuyên Cần Hàng Ngày</span>
          </div>
          <h2 className="text-xl font-black text-slate-800">
            Quản lý chuyên cần {classConfig.className || "Lớp 6A1"} — Ngày {new Date().toLocaleDateString("vi-VN")}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Cập nhật tức thì trạng thái có mặt, đi muộn hoặc nghỉ học của học sinh.
          </p>
        </div>

        <button
          onClick={handleMarkAllPresent}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md shadow-emerald-500/20 transition flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Đánh dấu Tất cả Có mặt (1-Click)</span>
        </button>
      </div>

      {/* 4 Summary Stats Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-soft flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Có mặt</span>
            <h4 className="text-xl font-black text-emerald-600 mt-0.5">{presentCount} <span className="text-xs text-slate-400 font-normal">HS</span></h4>
          </div>
          <span className="text-2xl">✅</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-soft flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Đi muộn</span>
            <h4 className="text-xl font-black text-amber-500 mt-0.5">{lateCount} <span className="text-xs text-slate-400 font-normal">HS</span></h4>
          </div>
          <span className="text-2xl">⏰</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-soft flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Nghỉ phép</span>
            <h4 className="text-xl font-black text-blue-600 mt-0.5">{excusedCount} <span className="text-xs text-slate-400 font-normal">HS</span></h4>
          </div>
          <span className="text-2xl">📝</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-soft flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Không phép</span>
            <h4 className="text-xl font-black text-rose-600 mt-0.5">{unexcusedCount} <span className="text-xs text-slate-400 font-normal">HS</span></h4>
          </div>
          <span className="text-2xl">❌</span>
        </div>
      </div>

      {/* Attendance Grid Table */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft">
        <h3 className="font-bold text-slate-800 text-base mb-4">Danh sách điểm danh ({students.length} học sinh)</h3>

        <div className="space-y-3">
          {students.map((s) => (
            <div
              key={s.id}
              className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${s.avatarColor} text-white font-bold text-xs flex items-center justify-center`}>
                  {s.initials}
                </div>
                <div>
                  <h5 className="font-bold text-slate-800 text-xs">{s.fullName}</h5>
                  <span className="text-[10px] text-slate-400">SBD: #{s.code} • Tổ {s.group}</span>
                </div>
              </div>

              {/* Status Selector Buttons */}
              <div className="flex items-center gap-1.5 w-full sm:w-auto">
                <button
                  onClick={() => handleStatusChange(s.id, "PRESENT")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    s.attendance === "PRESENT"
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-white text-slate-600 hover:bg-slate-200 border border-slate-200"
                  }`}
                >
                  ✅ Có mặt
                </button>
                <button
                  onClick={() => handleStatusChange(s.id, "LATE")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    s.attendance === "LATE"
                      ? "bg-amber-500 text-white shadow-sm"
                      : "bg-white text-slate-600 hover:bg-slate-200 border border-slate-200"
                  }`}
                >
                  ⏰ Đi muộn
                </button>
                <button
                  onClick={() => handleStatusChange(s.id, "EXCUSED")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    s.attendance === "EXCUSED"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-white text-slate-600 hover:bg-slate-200 border border-slate-200"
                  }`}
                >
                  📝 Có phép
                </button>
                <button
                  onClick={() => handleStatusChange(s.id, "UNEXCUSED")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    s.attendance === "UNEXCUSED"
                      ? "bg-rose-600 text-white shadow-sm"
                      : "bg-white text-slate-600 hover:bg-slate-200 border border-slate-200"
                  }`}
                >
                  ❌ Không phép
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
