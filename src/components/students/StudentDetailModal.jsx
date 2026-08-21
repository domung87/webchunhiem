import React from "react";
import { X, Calendar, Users, Award, Flame, Star, Phone, Shield, Activity } from "lucide-react";

export default function StudentDetailModal({ student, activities, onClose }) {
  if (!student) return null;

  // Filter activities for this student
  const studentLogs = activities.filter((act) => act.studentId === student.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-100 animate-in fade-in zoom-in duration-200">
        {/* Modal Header Banner */}
        <div className="gradient-banner p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4">
            <div className={`w-20 h-20 rounded-3xl ${student.avatarColor} text-white font-extrabold text-2xl flex items-center justify-center shadow-lg border-2 border-white/30`}>
              {student.initials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-xs font-semibold text-white">
                  Tổ {student.group}
                </span>
                <span className="bg-amber-400 text-slate-900 px-2 py-0.5 rounded-full text-xs font-extrabold">
                  {student.role}
                </span>
              </div>
              <h2 className="text-2xl font-black mt-1">{student.fullName}</h2>
              <p className="text-xs text-blue-100 mt-0.5">SBD: #{student.code} • Ngày sinh: {student.dob}</p>
            </div>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Key Stats Row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-brand-50 p-4 rounded-2xl border border-brand-100 text-center">
              <span className="text-xs font-medium text-slate-500 block">Tổng điểm tích lũy</span>
              <span className="text-2xl font-black text-brand-600 mt-1 block">{student.totalPoints}</span>
            </div>
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 text-center">
              <span className="text-xs font-medium text-slate-500 block">Điểm thi đua tuần</span>
              <span className="text-2xl font-black text-amber-500 mt-1 block">{student.weekPoints}</span>
            </div>
            <div className="bg-rose-50 p-4 rounded-2xl border border-rose-100 text-center">
              <span className="text-xs font-medium text-slate-500 block">Chuỗi ngày tốt</span>
              <span className="text-2xl font-black text-rose-500 mt-1 block flex items-center justify-center gap-1">
                <Flame className="w-5 h-5 fill-rose-500" />
                <span>{student.streakDays}</span>
              </span>
            </div>
          </div>

          {/* Strengths / Tag Pills */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
              <span>Điểm mạnh nổi bật</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {student.strengths.map((str, i) => (
                <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 font-semibold text-xs rounded-xl border border-slate-200">
                  ✨ {str}
                </span>
              ))}
            </div>
          </div>

          {/* Parent Connection Info */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 font-medium block">Phụ huynh học sinh</span>
              <h5 className="font-bold text-slate-800 text-sm mt-0.5">{student.parentName || "Chưa cập nhật"}</h5>
              <p className="text-xs text-slate-500">{student.parentPhone || "SĐT: ---"}</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block font-medium">Mã Cổng Phụ Huynh</span>
              <span className="font-mono text-xs font-bold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-lg border border-brand-200">
                {student.accessCode}
              </span>
            </div>
          </div>

          {/* Activity Log Timeline */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-brand-600" />
              <span>Lịch sử ghi nhận hoạt động ({studentLogs.length})</span>
            </h4>

            {studentLogs.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-4 text-center">Chưa có lịch sử cộng/trừ điểm nào trong tuần này.</p>
            ) : (
              <div className="space-y-2.5">
                {studentLogs.map((log) => (
                  <div key={log.id} className="p-3 bg-white border border-slate-100 rounded-xl flex items-center justify-between shadow-2xs">
                    <div className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-xl font-bold text-xs flex items-center justify-center ${
                        log.points > 0 ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                      }`}>
                        {log.points > 0 ? `+${log.points}` : log.points}
                      </span>
                      <div>
                        <h6 className="font-bold text-slate-800 text-xs">{log.title}</h6>
                        <span className="text-[10px] text-slate-400">{log.timestamp}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
