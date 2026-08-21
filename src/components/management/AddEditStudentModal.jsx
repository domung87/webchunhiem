import React, { useState } from "react";
import { X, UserPlus, Save } from "lucide-react";

export default function AddEditStudentModal({ student, totalGroups, onSave, onClose }) {
  const [fullName, setFullName] = useState(student ? student.fullName : "");
  const [code, setCode] = useState(student ? student.code : "");
  const [gender, setGender] = useState(student ? student.gender : "Nam");
  const [dob, setDob] = useState(student ? student.dob : "2015-05-15");
  const [group, setGroup] = useState(student ? student.group : 1);
  const [role, setRole] = useState(student ? student.role : "Thành viên");
  const [parentName, setParentName] = useState(student ? student.parentName : "");
  const [parentPhone, setParentPhone] = useState(student ? student.parentPhone : "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    const initials = fullName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(-2)
      .toUpperCase();

    const colors = ["bg-blue-600", "bg-emerald-500", "bg-amber-500", "bg-rose-500", "bg-purple-600", "bg-teal-600"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const updatedData = {
      id: student ? student.id : `std-${Date.now()}`,
      code: code.trim() || String(Math.floor(100 + Math.random() * 900)),
      fullName: fullName.trim(),
      gender,
      dob,
      group: Number(group),
      role: role.trim() || "Thành viên",
      totalPoints: student ? student.totalPoints : 0,
      weekPoints: student ? student.weekPoints : 0,
      streakDays: student ? student.streakDays : 0,
      strengths: student ? student.strengths : ["Ngoan ngoãn"],
      parentName: parentName.trim(),
      parentPhone: parentPhone.trim(),
      accessCode: student ? student.accessCode : `LHHP-5A4-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      attendance: student ? student.attendance : "PRESENT",
      avatarColor: student ? student.avatarColor : randomColor,
      initials,
    };

    onSave(updatedData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-100 animate-in fade-in zoom-in duration-200">
        <div className="gradient-banner p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition text-white"
          >
            <X className="w-5 h-5" />
          </button>
          <h3 className="text-xl font-bold">{student ? "Sửa Thông Tin Học Sinh" : "Thêm Học Sinh Mới"}</h3>
          <p className="text-xs text-blue-100 mt-1">Cập nhật hồ sơ học sinh cho Lớp 5A4</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Họ và tên học sinh (*)</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="VD: Nguyễn Bảo An"
              className="w-full px-3.5 py-2.5 text-xs font-bold border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Số báo danh / SBD</label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="268"
                className="w-full px-3.5 py-2.5 text-xs font-bold border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Giới tính</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs font-bold border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 bg-white"
              >
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Tổ học tập</label>
              <select
                value={group}
                onChange={(e) => setGroup(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 text-xs font-bold border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 bg-white"
              >
                {Array.from({ length: totalGroups || 4 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>Tổ {i + 1}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Vai trò / Chức vụ</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Thành viên / Lớp trưởng..."
                className="w-full px-3.5 py-2.5 text-xs font-bold border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Họ tên Phụ huynh</label>
              <input
                type="text"
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="Nguyễn Minh Anh"
                className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">SĐT Phụ huynh</label>
              <input
                type="text"
                value={parentPhone}
                onChange={(e) => setParentPhone(e.target.value)}
                placeholder="0912 345 678"
                className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center gap-3">
            <button
              type="submit"
              className="flex-1 bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-md shadow-brand-500/20"
            >
              <Save className="w-4 h-4" />
              <span>Lưu thông tin</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition"
            >
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
