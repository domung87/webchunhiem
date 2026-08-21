import React, { useState } from "react";
import CustomRewardModal from "./CustomRewardModal";
import confetti from "canvas-confetti";
import { Gift, Sparkles, CheckCircle2, Settings, ShoppingBag, ArrowRight } from "lucide-react";

export default function RewardStoreView({
  rewards,
  setRewards,
  students,
  setStudents,
  activities,
  setActivities,
}) {
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [selectedReward, setSelectedReward] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  const selectedStudent = students.find((s) => s.id === selectedStudentId);

  const handleExchangeReward = (reward) => {
    if (!selectedStudent) return;

    if (selectedStudent.totalPoints < reward.cost) {
      alert(`⚠️ Học sinh ${selectedStudent.fullName} chỉ có ${selectedStudent.totalPoints} điểm tích lũy, chưa đủ ${reward.cost} điểm để đổi quà này.`);
      return;
    }

    // Deduct points
    const updatedStudents = students.map((s) => {
      if (s.id === selectedStudent.id) {
        return {
          ...s,
          totalPoints: s.totalPoints - reward.cost,
        };
      }
      return s;
    });

    // Log Activity
    const nowStr = new Date().toISOString().replace("T", " ").substring(0, 19);
    const newLog = {
      id: `act-rw-${Date.now()}`,
      studentId: selectedStudent.id,
      studentName: selectedStudent.fullName,
      type: "REMINDER",
      title: `Đã đổi phần thưởng: ${reward.title} (${reward.icon})`,
      points: -reward.cost,
      timestamp: nowStr,
    };

    setStudents(updatedStudents);
    setActivities([newLog, ...activities]);

    // Trigger Confetti Effect!
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    setNotification({
      studentName: selectedStudent.fullName,
      rewardTitle: reward.title,
    });

    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-600 mb-1">
            <Gift className="w-4 h-4 text-amber-500" />
            <span>Cửa Hàng Đổi Thưởng Gamification</span>
          </div>
          <h2 className="text-xl font-black text-slate-800">
            Đổi quà khuyến khích tinh thần phấn đấu của học sinh
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Hệ thống sẽ tự động trừ điểm tích lũy và ghi lại nhật ký đổi thưởng công khai.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition flex items-center gap-2"
        >
          <Settings className="w-4 h-4" />
          <span>Quản lý danh mục quà</span>
        </button>
      </div>

      {/* Success Notification Alert */}
      {notification && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-900 animate-in fade-in slide-in-from-top duration-300">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
          <div>
            <h4 className="font-bold text-sm">Đổi quà thành công! 🎉</h4>
            <p className="text-xs text-emerald-700 mt-0.5">
              Học sinh <strong>{notification.studentName}</strong> đã nhận phần thưởng <strong>{notification.rewardTitle}</strong>.
            </p>
          </div>
        </div>
      )}

      {/* Select Student for Exchange */}
      <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:w-auto">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
            Chọn học sinh đổi quà:
          </label>
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="w-full sm:w-80 px-4 py-2.5 text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="">-- Chọn tên học sinh --</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.fullName} (Tổ {s.group} • {s.totalPoints} điểm tích lũy)
              </option>
            ))}
          </select>
        </div>

        {selectedStudent && (
          <div className="flex items-center gap-3 p-3 bg-brand-50 rounded-2xl border border-brand-100 text-brand-900 w-full sm:w-auto">
            <div className={`w-10 h-10 rounded-xl ${selectedStudent.avatarColor} text-white font-bold text-xs flex items-center justify-center`}>
              {selectedStudent.initials}
            </div>
            <div>
              <h5 className="font-bold text-xs">{selectedStudent.fullName}</h5>
              <p className="text-[11px] text-brand-700 font-semibold">Điểm tích lũy hiện có: <span className="text-sm font-black text-brand-600">{selectedStudent.totalPoints}đ</span></p>
            </div>
          </div>
        )}
      </div>

      {/* Reward Grid Catalog */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {rewards.map((rw) => {
          const canAfford = selectedStudent && selectedStudent.totalPoints >= rw.cost;
          return (
            <div
              key={rw.id}
              className="bg-white rounded-3xl p-5 border border-slate-100 shadow-soft hover:shadow-card transition flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 font-extrabold text-3xl flex items-center justify-center mb-3 shadow-xs">
                  {rw.icon}
                </div>
                <h4 className="font-bold text-slate-800 text-base">{rw.title}</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{rw.description}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 font-medium block">Chi phí đổi</span>
                  <span className="text-base font-black text-amber-500">{rw.cost} điểm</span>
                </div>

                <button
                  disabled={!selectedStudentId || !canAfford}
                  onClick={() => handleExchangeReward(rw)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    !selectedStudentId
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : canAfford
                      ? "bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-500/20"
                      : "bg-rose-50 text-rose-500 cursor-not-allowed border border-rose-100"
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{canAfford ? "Đổi phần thưởng" : "Chưa đủ điểm"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Reward Modal */}
      {isModalOpen && (
        <CustomRewardModal
          rewards={rewards}
          onSaveRewards={setRewards}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}
