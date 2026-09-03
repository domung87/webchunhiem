import React, { useState } from "react";
import { X, Sparkles, Maximize2, Download, Volume2, Award, Heart, Play } from "lucide-react";
import confetti from "canvas-confetti";
import { audioService } from "../../services/audioService";

export default function WelcomeBannerModal({ teacher, classConfig, onClose }) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [customSlogan, setCustomSlogan] = useState(
    "Mỗi ngày đến trường là một ngày vui — Cùng nhau kiến tạo một Lớp Học Hạnh Phúc!"
  );

  const handleTriggerCelebration = () => {
    audioService.playVictory();
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className={`bg-white rounded-3xl shadow-2xl w-full border border-slate-100 overflow-hidden transition-all duration-300 ${
        isFullscreen ? "fixed inset-0 rounded-none z-60" : "max-w-4xl"
      }`}>
        {/* Top Control Bar */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>MAKET CHÀO ĐÓN NĂM HỌC MỚI 2026 – 2027</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleTriggerCelebration}
              className="px-3.5 py-1.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-black text-xs rounded-xl shadow-md transition flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Bắn Pháo Hoa & Âm Thanh 🎉</span>
            </button>

            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition text-white"
              title="Bật/Tắt Toàn màn hình"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 bg-white/10 hover:bg-rose-500/80 rounded-xl transition text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Maket Content Display Board */}
        <div className="p-6 bg-gradient-to-b from-blue-900 via-brand-900 to-slate-950 text-white text-center relative overflow-hidden min-h-[480px] flex flex-col justify-between border-b border-brand-800">
          {/* Decorative Sparkles & Glowing Orbs */}
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl pointer-events-none"></div>

          {/* Header Banner Subtitle */}
          <div className="relative z-10 space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-xs font-extrabold uppercase tracking-widest text-amber-300 shadow-inner">
              <span>{classConfig.schoolName || "TRƯỜNG THCS KHÁNH HÀ"}</span>
              <span>•</span>
              <span>LỚP HẠNH PHÚC</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-amber-400 drop-shadow-md tracking-tight uppercase py-1">
              CHÀO ĐÓN NĂM HỌC MỚI 2026 – 2027
            </h1>
          </div>

          {/* Main Title Class Name */}
          <div className="relative z-10 my-6 py-6 px-8 bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 shadow-2xl max-w-2xl mx-auto">
            <span className="text-sm font-extrabold text-blue-200 uppercase tracking-wider block mb-1">
              NHIỆT LIỆT CHÀO ĐÓN CÁC EM HỌC SINH
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white drop-shadow-lg tracking-wider">
              {classConfig.className || "LỚP 6A1"}
            </h2>
            <p className="text-xs md:text-sm text-amber-200 font-semibold mt-2 italic">
              " {customSlogan} "
            </p>
          </div>

          {/* Teacher Footer Info */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs font-semibold text-blue-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-400 text-slate-900 font-black flex items-center justify-center text-xs">
                GV
              </div>
              <span>Giáo viên chủ nhiệm: <strong>{teacher.fullName}</strong></span>
            </div>

            <div className="flex items-center gap-3">
              <span className="bg-white/10 px-3 py-1 rounded-full border border-white/20">
                Sĩ số: {classConfig.totalStudents || 29} học sinh
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-400/30">
                ✅ Sẵn sàng khai giảng
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions & Custom Slogan Form */}
        {!isFullscreen && (
          <div className="p-5 bg-slate-50 space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Tùy chỉnh Khẩu hiệu / Slogan chào mừng:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={customSlogan}
                onChange={(e) => setCustomSlogan(e.target.value)}
                className="flex-1 px-4 py-2.5 text-xs font-medium bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
                placeholder="Nhập khẩu hiệu chào đón năm học mới..."
              />
              <button
                onClick={handleTriggerCelebration}
                className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Trình chiếu trên lớp</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
