import React, { useState } from "react";
import { X, Plus, Trash2, Edit2, Smile, AlertCircle } from "lucide-react";

export default function CustomCategoryModal({ categories, onSaveCategories, onClose }) {
  const [catList, setCatList] = useState([...categories]);
  const [newTitle, setNewTitle] = useState("");
  const [newPoints, setNewPoints] = useState(5);
  const [newType, setNewType] = useState("POSITIVE");
  const [newIcon, setNewIcon] = useState("⭐");

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newItem = {
      id: `cat-${Date.now()}`,
      title: newTitle.trim(),
      points: newType === "POSITIVE" ? Math.abs(newPoints) : -Math.abs(newPoints),
      type: newType,
      icon: newIcon || (newType === "POSITIVE" ? "⭐" : "⚠️"),
    };

    const updated = [newItem, ...catList];
    setCatList(updated);
    onSaveCategories(updated);
    setNewTitle("");
  };

  const handleDeleteCategory = (id) => {
    const updated = catList.filter((c) => c.id !== id);
    setCatList(updated);
    onSaveCategories(updated);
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
          <h3 className="text-xl font-bold">Quản lý Danh mục Điểm</h3>
          <p className="text-xs text-blue-100 mt-1">Thêm, sửa, xóa tiêu chí điểm thưởng & nhắc nhở</p>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Add Category Form */}
          <form onSubmit={handleAddCategory} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Thêm danh mục mới</h4>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Tên danh mục..."
                className="col-span-2 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <input
                type="text"
                value={newIcon}
                onChange={(e) => setNewIcon(e.target.value)}
                placeholder="Icon (vd: ⭐)"
                className="px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-center"
              />
            </div>

            <div className="flex items-center gap-3">
              <select
                value={newType}
                onChange={(e) => {
                  setNewType(e.target.value);
                  setNewPoints(e.target.value === "POSITIVE" ? 5 : 2);
                }}
                className="px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
              >
                <option value="POSITIVE">Cộng điểm (+)</option>
                <option value="REMINDER">Trừ điểm (-)</option>
              </select>

              <input
                type="number"
                value={newPoints}
                onChange={(e) => setNewPoints(Number(e.target.value))}
                placeholder="Số điểm"
                className="w-24 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
              />

              <button
                type="submit"
                className="flex-1 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs py-2 px-3 rounded-xl transition flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4" />
                <span>Thêm</span>
              </button>
            </div>
          </form>

          {/* Categories List */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Danh mục hiện tại ({catList.length})</h4>
            {catList.map((cat) => (
              <div key={cat.id} className="p-3 bg-white border border-slate-100 rounded-xl flex items-center justify-between shadow-2xs">
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">{cat.icon}</span>
                  <div>
                    <h5 className="font-bold text-slate-800 text-xs">{cat.title}</h5>
                    <span className={`text-[10px] font-bold ${cat.points > 0 ? "text-emerald-600" : "text-rose-600"}`}>
                      {cat.points > 0 ? `+${cat.points} điểm` : `${cat.points} điểm`}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteCategory(cat.id)}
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
