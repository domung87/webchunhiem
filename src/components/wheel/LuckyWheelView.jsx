import React, { useState } from "react";
import FullscreenWheelModal from "./FullscreenWheelModal";
import { Dices, Maximize2, Users, Filter, CheckCircle2 } from "lucide-react";

export default function LuckyWheelView({ students, classConfig }) {
  const [selectedGroupFilter, setSelectedGroupFilter] = useState("ALL");
  const [onlyPresent, setOnlyPresent] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Filter Candidates
  const candidateList = students.filter((s) => {
    const matchesGroup = selectedGroupFilter === "ALL" || s.group === Number(selectedGroupFilter);
    const matchesAttendance = !onlyPresent || s.attendance === "PRESENT";
    return matchesGroup && matchesAttendance;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-purple-600 mb-1">
            <Dices className="w-4 h-4" />
            <span>Gọi Tên Vui — Vòng Quay Lớp Học May Mắn</span>
          </div>
          <h2 className="text-xl font-black text-slate-800">
            Tạo không khí sôi nổi & công bằng trong giờ học ({candidateList.length} học sinh sẵn sàng)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Tự động loại bỏ học sinh vắng mặt và phát nhạc chiến thắng rực rỡ khi dừng.
          </p>
        </div>

        <button
          onClick={() => setIsFullscreen(true)}
          className="px-5 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-black text-xs rounded-2xl shadow-lg shadow-purple-500/25 transition flex items-center gap-2"
        >
          <Maximize2 className="w-4 h-4" />
          <span>Mở Trình Chiếu Bảng Lớp (Toàn màn hình)</span>
        </button>
      </div>

      {/* Configuration & Filter options */}
      <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Phạm vi quay:
          </label>
          <select
            value={selectedGroupFilter}
            onChange={(e) => setSelectedGroupFilter(e.target.value)}
            className="px-3.5 py-2 text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="ALL">Toàn bộ lớp học</option>
            {[1, 2, 3, 4].map((g) => (
              <option key={g} value={g}>Chỉ quay Tổ {g}</option>
            ))}
          </select>
        </div>

        {/* Toggle Only Present Checkbox */}
        <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer bg-slate-50 px-4 py-2 rounded-xl border border-slate-200">
          <input
            type="checkbox"
            checked={onlyPresent}
            onChange={(e) => setOnlyPresent(e.target.checked)}
            className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
          />
          <span>Chỉ quay học sinh có mặt (✅ Tự động loại vắng)</span>
        </label>
      </div>

      {/* In-page Wheel Display Card */}
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-soft text-center space-y-4">
        <div className="w-20 h-20 bg-purple-50 text-purple-600 rounded-3xl mx-auto flex items-center justify-center text-3xl font-black shadow-inner">
          🎡
        </div>
        <h3 className="text-2xl font-black text-slate-800">Sẵn sàng trình chiếu Vòng Quay!</h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Bấm nút phía trên để mở chế độ **Toàn Màn Hình** tối ưu nhất khi chiếu lên TV/Bảng thông minh của lớp học.
        </p>

        <button
          onClick={() => setIsFullscreen(true)}
          className="px-8 py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-purple-500/30 transition inline-flex items-center gap-2"
        >
          <Dices className="w-5 h-5" />
          <span>Quay ngay bây giờ!</span>
        </button>
      </div>

      {/* Fullscreen Wheel Modal */}
      {isFullscreen && (
        <FullscreenWheelModal
          candidateList={candidateList}
          onClose={() => setIsFullscreen(false)}
        />
      )}
    </div>
  );
}
