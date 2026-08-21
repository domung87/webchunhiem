import React, { useState } from "react";
import { X, Plus, Trash2, Gift } from "lucide-react";

export default function CustomRewardModal({ rewards, onSaveRewards, onClose }) {
  const [rewardList, setRewardList] = useState([...rewards]);
  const [title, setTitle] = useState("");
  const [cost, setCost] = useState(50);
  const [icon, setIcon] = useState("🎁");
  const [description, setDescription] = useState("");

  const handleAddReward = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newItem = {
      id: `rw-${Date.now()}`,
      title: title.trim(),
      cost: Number(cost),
      icon: icon || "🎁",
      description: description.trim() || "Phần thưởng hấp dẫn từ cô giáo chủ nhiệm",
      stock: 10,
    };

    const updated = [newItem, ...rewardList];
    setRewardList(updated);
    onSaveRewards(updated);
    setTitle("");
    setDescription("");
  };

  const handleDelete = (id) => {
    const updated = rewardList.filter((r) => r.id !== id);
    setRewardList(updated);
    onSaveRewards(updated);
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
          <h3 className="text-xl font-bold">Quản lý Kho Phần Thưởng</h3>
          <p className="text-xs text-blue-100 mt-1">Thêm, chỉnh sửa danh mục quà tặng Gamification cho học sinh</p>
        </div>

        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* Form add reward */}
          <form onSubmit={handleAddReward} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Thêm quà mới</h4>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Tên quà tặng..."
                className="col-span-2 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <input
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="Icon (vd: 🎁)"
                className="px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-center"
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="number"
                value={cost}
                onChange={(e) => setCost(Number(e.target.value))}
                placeholder="Số điểm cần đổi"
                className="w-32 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
              />

              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mô tả quà tặng..."
                className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs py-2 px-3 rounded-xl transition flex items-center justify-center gap-1"
            >
              <Plus className="w-4 h-4" />
              <span>Lưu quà mới</span>
            </button>
          </form>

          {/* List of Rewards */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Danh sách quà hiện tại ({rewardList.length})</h4>
            {rewardList.map((rw) => (
              <div key={rw.id} className="p-3 bg-white border border-slate-100 rounded-xl flex items-center justify-between shadow-2xs">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{rw.icon}</span>
                  <div>
                    <h5 className="font-bold text-slate-800 text-xs">{rw.title}</h5>
                    <p className="text-[10px] text-slate-500">{rw.description}</p>
                    <span className="text-[10px] font-black text-amber-600 block mt-0.5">Chi phí: {rw.cost} điểm</span>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(rw.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
