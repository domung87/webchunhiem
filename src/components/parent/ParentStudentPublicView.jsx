import React, { useState } from "react";
import { Search, Heart, Mail, CheckCircle2, Flame, Award, ArrowLeft, ShieldCheck } from "lucide-react";

export default function ParentStudentPublicView({
  students,
  activities,
  teacher,
  classConfig,
  onBack,
}) {
  const [accessCodeInput, setAccessCodeInput] = useState("");
  const [activeStudent, setActiveStudent] = useState(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackCategory, setFeedbackCategory] = useState("Exchange"); // Exchange, Absence, ThankYou
  const [errorMessage, setErrorMessage] = useState("");

  const handleLookup = (e) => {
    e.preventDefault();
    setErrorMessage("");
    const code = accessCodeInput.trim().toUpperCase();
    const found = students.find((s) => s.accessCode.toUpperCase() === code);

    if (found) {
      setActiveStudent(found);
    } else {
      setErrorMessage("⚠️ Mã truy cập không hợp lệ. Vui lòng kiểm tra lại mã in trên Thẻ học sinh (dạng LHHP-XXXX-XXXX).");
    }
  };

  const handleSendFeedbackGmail = () => {
    if (!feedbackText.trim()) return;

    const teacherEmail = teacher.email || "domung.thcs@gmail.com";
    const subject = encodeURIComponent(`[Cổng Phụ Huynh] Trao đổi thông tin học sinh: ${activeStudent?.fullName || ""}`);
    const body = encodeURIComponent(
      `Kính gửi Cô ${teacher.fullName},\n\nTôi là phụ huynh em: ${activeStudent?.fullName} (Mã: ${activeStudent?.accessCode}).\n\nNội dung nhắn gửi (${feedbackCategory}):\n${feedbackText}\n\nTrân trọng cảm ơn Cô!`
    );

    window.open(`mailto:${teacherEmail}?subject=${subject}&body=${body}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#F4F7FE] py-8 px-4 font-sans text-slate-800 flex items-center justify-center">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-card overflow-hidden border border-slate-100">
        {/* Banner Header */}
        <div className="gradient-banner p-6 text-white text-center relative">
          {onBack && (
            <button
              onClick={onBack}
              className="absolute top-4 left-4 p-2 bg-white/10 hover:bg-white/20 rounded-xl transition text-white text-xs font-bold flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại</span>
            </button>
          )}

          <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-2 border border-white/30">
            <Heart className="w-7 h-7 text-rose-300 fill-rose-300" />
          </div>
          <h2 className="text-xl font-extrabold">CỔNG THÔNG TIN PHỤ HUYNH</h2>
          <p className="text-xs text-blue-100 mt-0.5">
            {classConfig.schoolName} — {classConfig.className} (GVCN: {teacher.fullName})
          </p>
        </div>

        {/* Form Lookup */}
        {!activeStudent ? (
          <div className="p-8 space-y-6">
            <form onSubmit={handleLookup} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Nhập mã tra cứu riêng của con (VD: LHHP-6A1-BA01)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={accessCodeInput}
                    onChange={(e) => setAccessCodeInput(e.target.value)}
                    placeholder="LHHP-XXXX-XXXX"
                    className="w-full px-4 py-3.5 text-center font-mono font-bold text-base text-brand-600 uppercase border-2 border-slate-200 rounded-2xl focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
                  />
                  <Search className="w-5 h-5 text-slate-400 absolute left-4 top-4" />
                </div>
                {errorMessage && <p className="text-xs text-rose-600 mt-2 font-semibold">{errorMessage}</p>}
              </div>

              <button
                type="submit"
                className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-3.5 rounded-2xl shadow-lg shadow-brand-500/25 transition text-sm"
              >
                Tra cứu kết quả học tập của con 🚀
              </button>
            </form>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <span className="text-xs text-slate-500">Mã truy cập được giáo viên cấp riêng cho từng gia đình. Liên hệ GVCN nếu quên mã.</span>
            </div>
          </div>
        ) : (
          /* Student Info Result View for Parent */
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className={`w-14 h-14 rounded-2xl ${activeStudent.avatarColor} text-white font-black text-lg flex items-center justify-center shadow-md`}>
                  {activeStudent.initials}
                </div>
                <div>
                  <h3 className="font-black text-lg text-slate-800">{activeStudent.fullName}</h3>
                  <p className="text-xs text-slate-500">Tổ {activeStudent.group} • {activeStudent.role}</p>
                </div>
              </div>

              <button
                onClick={() => setActiveStudent(null)}
                className="text-xs font-bold text-slate-400 hover:text-slate-700"
              >
                Tra cứu mã khác
              </button>
            </div>

            {/* Stats summary */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-brand-50 p-3.5 rounded-2xl border border-brand-100">
                <span className="text-[11px] text-slate-500 block">Tổng điểm</span>
                <span className="text-xl font-black text-brand-600">{activeStudent.totalPoints}</span>
              </div>
              <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-100">
                <span className="text-[11px] text-slate-500 block">Điểm tuần</span>
                <span className="text-xl font-black text-amber-500">{activeStudent.weekPoints}</span>
              </div>
              <div className="bg-rose-50 p-3.5 rounded-2xl border border-rose-100">
                <span className="text-[11px] text-slate-500 block">Ngày tốt</span>
                <span className="text-xl font-black text-rose-500 flex items-center justify-center gap-0.5">
                  <Flame className="w-4 h-4 fill-rose-500" />
                  <span>{activeStudent.streakDays}</span>
                </span>
              </div>
            </div>

            {/* Parent Feedback Form */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
              <h4 className="font-bold text-xs text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-brand-600" />
                <span>Gửi lời nhắn / Phản hồi tới Giáo viên chủ nhiệm</span>
              </h4>

              <select
                value={feedbackCategory}
                onChange={(e) => setFeedbackCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl"
              >
                <option value="Exchange">💬 Trao đổi tình hình học tập</option>
                <option value="Absence">📝 Xin phép nghỉ học</option>
                <option value="ThankYou">❤️ Lời cảm ơn cô giáo</option>
              </select>

              <textarea
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Nhập nội dung lời nhắn..."
                rows={3}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
              />

              <button
                onClick={handleSendFeedbackGmail}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 rounded-xl transition shadow-md shadow-emerald-500/20"
              >
                Gửi qua Gmail tới Cô {teacher.fullName} 📧
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
