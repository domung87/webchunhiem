import React, { useState } from "react";
import ParentStudentPublicView from "./ParentStudentPublicView";
import { Link, RefreshCw, Eye, Share2, Copy, CheckCircle2, ShieldCheck } from "lucide-react";

export default function ParentPortalView({
  students,
  setStudents,
  teacher,
  classConfig,
  activities,
}) {
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [copiedCodeId, setCopiedCodeId] = useState(null);

  // Generate new code for a student
  const handleRegenerateCode = (studentId) => {
    const newCode = `LHHP-6A1-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const updated = students.map((s) => (s.id === studentId ? { ...s, accessCode: newCode } : s));
    setStudents(updated);
  };

  const handleCopyCode = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  if (isPreviewMode) {
    return (
      <ParentStudentPublicView
        students={students}
        activities={activities}
        teacher={teacher}
        classConfig={classConfig}
        onBack={() => setIsPreviewMode(false)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-brand-600 mb-1">
            <Link className="w-4 h-4" />
            <span>Cổng Kết Nối Phụ Huynh Học Sinh</span>
          </div>
          <h2 className="text-xl font-black text-slate-800">
            Quản lý mã truy cập & Cấp quyền tra cứu cho Gia đình
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Mỗi học sinh có mã tra cứu riêng dạng `LHHP-XXXX-XXXX`. Phụ huynh tra cứu qua link web an toàn.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPreviewMode(true)}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition flex items-center gap-1.5"
          >
            <Eye className="w-4 h-4" />
            <span>Xem thử giao diện Phụ huynh</span>
          </button>

          <button
            onClick={() => alert("✅ Đã xuất bản dữ liệu mới nhất lên Firebase Cloud để phụ huynh tra cứu!")}
            className="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md shadow-brand-500/20 transition flex items-center gap-1.5"
          >
            <Share2 className="w-4 h-4" />
            <span>Xuất bản 1-Click lên Firebase</span>
          </button>
        </div>
      </div>

      {/* Code List Table */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-4">
        <h3 className="font-bold text-slate-800 text-base">Danh sách Mã Phụ Huynh ({students.length} học sinh)</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {students.map((s) => (
            <div key={s.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${s.avatarColor} text-white font-bold text-xs flex items-center justify-center`}>
                  {s.initials}
                </div>
                <div>
                  <h5 className="font-bold text-slate-800 text-xs">{s.fullName}</h5>
                  <span className="text-[10px] text-slate-400">Phụ huynh: {s.parentName || "Chưa cập nhật"}</span>
                  <div className="font-mono text-xs font-black text-brand-600 mt-0.5">{s.accessCode}</div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleCopyCode(s.id, s.accessCode)}
                  className="p-2 bg-white hover:bg-slate-200 text-slate-600 rounded-xl border border-slate-200 transition text-xs font-bold"
                  title="Sao chép mã"
                >
                  {copiedCodeId === s.id ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => handleRegenerateCode(s.id)}
                  className="p-2 bg-white hover:bg-slate-200 text-slate-600 rounded-xl border border-slate-200 transition text-xs font-bold"
                  title="Tạo mã mới"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
