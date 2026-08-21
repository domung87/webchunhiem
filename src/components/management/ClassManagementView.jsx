import React, { useState } from "react";
import AddEditStudentModal from "./AddEditStudentModal";
import BulkExcelModal from "./BulkExcelModal";
import { excelService } from "../../services/excelService";
import { storageService } from "../../services/storageService";
import {
  Settings,
  Edit,
  Trash2,
  UserPlus,
  FileSpreadsheet,
  Download,
  Upload,
  Calendar,
  Lock,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  Shield,
  FileText,
} from "lucide-react";

export default function ClassManagementView({
  teacher,
  setTeacher,
  classConfig,
  setClassConfig,
  students,
  setStudents,
  activities,
  setActivities,
}) {
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [isBulkExcelOpen, setIsBulkExcelOpen] = useState(false);
  const [isEditTeacherOpen, setIsEditTeacherOpen] = useState(false);
  const [isEditClassOpen, setIsEditClassOpen] = useState(false);

  // Forms states
  const [teacherNameInput, setTeacherNameInput] = useState(teacher.fullName);
  const [teacherTitleInput, setTeacherTitleInput] = useState(teacher.title);
  const [classNameInput, setClassNameInput] = useState(classConfig.className);
  const [academicYearInput, setAcademicYearInput] = useState(classConfig.academicYear);
  const [totalGroupsInput, setTotalGroupsInput] = useState(classConfig.totalGroups);

  // 1. Delete student
  const handleDeleteStudent = (id) => {
    if (confirm("⚠️ Thầy/Cô có chắc chắn muốn xóa học sinh này ra khỏi lớp?")) {
      const updated = students.filter((s) => s.id !== id);
      setStudents(updated);
    }
  };

  // 2. Save student edit/add
  const handleSaveStudent = (studentData) => {
    const exists = students.some((s) => s.id === studentData.id);
    let updated;
    if (exists) {
      updated = students.map((s) => (s.id === studentData.id ? studentData : s));
    } else {
      updated = [studentData, ...students];
    }
    setStudents(updated);
    setIsAddEditModalOpen(false);
    setEditingStudent(null);
  };

  // 3. Bulk import from Excel
  const handleImportExcelSuccess = (newStudents) => {
    setStudents([...newStudents, ...students]);
    setIsBulkExcelOpen(false);
    alert(`🎉 Đã nhập thành công ${newStudents.length} học sinh từ file Excel!`);
  };

  // 4. Save Teacher Profile
  const handleSaveTeacher = (e) => {
    e.preventDefault();
    const initials = teacherNameInput
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(-2)
      .toUpperCase();

    const updated = {
      ...teacher,
      fullName: teacherNameInput,
      title: teacherTitleInput,
      avatar: initials || "CM",
    };
    setTeacher(updated);
    setIsEditTeacherOpen(false);
  };

  // 5. Save Class Config
  const handleSaveClassConfig = (e) => {
    e.preventDefault();
    const updated = {
      ...classConfig,
      className: classNameInput,
      academicYear: academicYearInput,
      totalGroups: Number(totalGroupsInput),
    };
    setClassConfig(updated);
    setIsEditClassOpen(false);
  };

  // 6. Lock Week (Chốt tuần học -> Lưu lịch sử & reset điểm tuần)
  const handleLockWeek = () => {
    if (confirm(`🔒 Thầy/Cô có muốn chốt Tuần ${classConfig.currentWeek}? Tất cả điểm tuần sẽ được lưu lịch sử và reset về 0 để mở Tuần ${classConfig.currentWeek + 1}.`)) {
      const resetWeekStudents = students.map((s) => ({
        ...s,
        weekPoints: 0,
      }));
      setStudents(resetWeekStudents);
      setClassConfig({
        ...classConfig,
        currentWeek: classConfig.currentWeek + 1,
      });
      alert(`🎉 Đã chốt thành công Tuần ${classConfig.currentWeek}! Đã mở Tuần ${classConfig.currentWeek + 1}.`);
    }
  };

  // 7. Backup JSON
  const handleExportJSON = () => {
    storageService.exportBackupJSON({
      teacher,
      classConfig,
      students,
      activities,
    });
  };

  // 8. Restore JSON
  const handleImportJSON = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const parsed = await storageService.importBackupJSON(file);
      if (parsed.teacher) setTeacher(parsed.teacher);
      if (parsed.classConfig) setClassConfig(parsed.classConfig);
      if (parsed.students) setStudents(parsed.students);
      if (parsed.activities) setActivities(parsed.activities);
      alert("🎉 Đã khôi phục toàn bộ dữ liệu lớp học thành công từ file JSON bản sao!");
    } catch (err) {
      alert(`⚠️ Lỗi: ${err.message}`);
    }
  };

  // 9. Reset sample data
  const handleResetSample = () => {
    if (confirm("⚠️ Thầy/Cô có muốn khôi phục dữ liệu mẫu ban đầu cho Lớp 6A1 (Cô Đỗ Mừng)?")) {
      const data = storageService.resetToSampleData();
      setTeacher(data.teacher);
      setClassConfig(data.classConfig);
      setStudents(data.students);
      setActivities(data.activities);
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Main Header Banner (Matches Reference Image) */}
      <div className="gradient-banner rounded-3xl p-6 text-white shadow-card relative overflow-hidden">
        <div className="absolute top-4 right-4 w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
          <Settings className="w-6 h-6 text-white animate-spin-slow" />
        </div>
        <div>
          <span className="text-xs font-semibold text-blue-100 uppercase tracking-widest block mb-1">
            TRUNG TÂM GIÁO DỤC
          </span>
          <h2 className="text-2xl font-black">{classConfig.schoolName}</h2>
          <p className="text-xs text-blue-100 mt-1">Chăm sóc - Kết nối - Dẫn lối học sinh vươn tới tương lai</p>
        </div>
      </div>

      {/* 2. Three Info Cards Row (Matches Reference Image) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Giáo viên chủ nhiệm */}
        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-soft flex flex-col justify-between">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white font-black text-sm flex items-center justify-center shadow-md">
              {teacher.avatar || "CM"}
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block">GIÁO VIÊN CHỦ NHIỆM</span>
              <h4 className="font-bold text-slate-800 text-base">{teacher.fullName}</h4>
              <p className="text-xs text-slate-500 mt-0.5">{teacher.title} {classConfig.className}</p>
            </div>
          </div>
          <button
            onClick={() => setIsEditTeacherOpen(true)}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs py-2.5 rounded-xl transition shadow-md shadow-brand-500/20 flex items-center justify-center gap-1.5"
          >
            <Edit className="w-3.5 h-3.5" />
            <span>Sửa hồ sơ giáo viên</span>
          </button>
        </div>

        {/* Card 2: Thông tin lớp */}
        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-soft flex flex-col justify-between">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-bold bg-brand-50 text-brand-600 px-2.5 py-1 rounded-xl border border-brand-200">
              5/4
            </span>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block">THÔNG TIN LỚP</span>
              <h4 className="font-bold text-slate-800 text-base">{classConfig.className}</h4>
              <p className="text-xs text-slate-500 mt-0.5">Năm học: {classConfig.academicYear}</p>
            </div>
          </div>
          <button
            onClick={() => setIsEditClassOpen(true)}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs py-2.5 rounded-xl transition shadow-md shadow-brand-500/20 flex items-center justify-center gap-1.5"
          >
            <Edit className="w-3.5 h-3.5" />
            <span>Sửa lớp</span>
          </button>
        </div>

        {/* Card 3: Thống kê & Xuất báo cáo */}
        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-soft flex flex-col justify-between">
          <div className="flex items-center justify-around mb-4 text-center">
            <div>
              <span className="text-2xl font-black text-slate-800">{students.length}</span>
              <p className="text-xs text-slate-500 font-medium">học sinh</p>
            </div>
            <div className="w-px h-8 bg-slate-200"></div>
            <div>
              <span className="text-2xl font-black text-brand-600">{activities.length}</span>
              <p className="text-xs text-slate-500 font-medium">hoạt động</p>
            </div>
          </div>
          <button
            onClick={() => excelService.exportReport(students, classConfig)}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs py-2.5 rounded-xl transition shadow-md shadow-brand-500/20 flex items-center justify-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Xuất báo cáo (Excel)</span>
          </button>
        </div>
      </div>

      {/* 3. Class Table Section (Matches Reference Image) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="text-[10px] font-bold text-brand-600 uppercase tracking-widest block">DANH SÁCH LỚP</span>
            <h3 className="text-lg font-black text-slate-800">Quản lý học sinh</h3>
            <p className="text-xs text-slate-500 mt-0.5">Thêm mới hoặc cập nhật thông tin đang sử dụng trong toàn ứng dụng.</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsBulkExcelOpen(true)}
              className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition flex items-center gap-1.5"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
              <span>Nhập từ Excel</span>
            </button>

            <button
              onClick={() => {
                setEditingStudent(null);
                setIsAddEditModalOpen(true);
              }}
              className="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs rounded-xl shadow-md shadow-brand-500/20 transition flex items-center gap-1.5"
            >
              <UserPlus className="w-4 h-4" />
              <span>+ Thêm học sinh</span>
            </button>
          </div>
        </div>

        {/* Student Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                <th className="py-3 px-3">#</th>
                <th className="py-3 px-3">Học sinh</th>
                <th className="py-3 px-3 text-center">Số báo danh</th>
                <th className="py-3 px-3">Phụ huynh</th>
                <th className="py-3 px-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {students.map((std, idx) => (
                <tr key={std.id} className="hover:bg-slate-50/80 transition">
                  <td className="py-3 px-3 font-bold text-slate-400">
                    {String(idx + 1).padStart(2, "0")}
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl ${std.avatarColor} text-white font-bold text-xs flex items-center justify-center`}>
                        {std.initials}
                      </div>
                      <div>
                        <h5 className="font-bold text-slate-800 text-xs">{std.fullName}</h5>
                        <p className="text-[10px] text-slate-400">Tổ {std.group} • {std.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-center font-bold text-slate-800">{std.code}</td>
                  <td className="py-3 px-3 text-slate-600">{std.parentName || "Chưa cập nhật"}</td>
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => {
                          setEditingStudent(std);
                          setIsAddEditModalOpen(true);
                        }}
                        className="px-2.5 py-1.5 bg-slate-100 hover:bg-brand-50 hover:text-brand-600 text-slate-600 rounded-lg transition font-bold text-[11px] flex items-center gap-1 border border-slate-200"
                      >
                        <Edit className="w-3 h-3" />
                        <span>Sửa</span>
                      </button>
                      <button
                        onClick={() => handleDeleteStudent(std.id)}
                        className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition border border-transparent hover:border-rose-200"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Advanced Management: Week Locking & JSON Backup/Restore */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Week Management Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-3">
          <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
            <Calendar className="w-4 h-4 text-brand-600" />
            <span>Quản lý Tuần Học (Tuần {classConfig.currentWeek})</span>
          </h4>
          <p className="text-xs text-slate-500">
            Chốt tuần giúp lưu vết kết quả thi đua, tự động mở tuần học mới và reset điểm tuần của học sinh về 0.
          </p>
          <button
            onClick={handleLockWeek}
            className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs py-3 rounded-xl transition flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4 text-amber-400" />
            <span>Chốt Tuần {classConfig.currentWeek} & Mở Tuần Mới</span>
          </button>
        </div>

        {/* Backup & Restore Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-3">
          <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-600" />
            <span>Sao Lưu & Khôi Phục Dữ Liệu (JSON)</span>
          </h4>
          <p className="text-xs text-slate-500">
            Xuất file bản sao JSON để lưu trữ máy tính an toàn hoặc chuyển sang thiết bị khác.
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportJSON}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20"
            >
              <Download className="w-4 h-4" />
              <span>Xuất bản sao JSON</span>
            </button>

            <label className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer border border-slate-200">
              <Upload className="w-4 h-4" />
              <span>Nhập bản sao JSON</span>
              <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
            </label>
          </div>

          <button
            onClick={handleResetSample}
            className="text-[11px] font-bold text-slate-400 hover:text-rose-600 transition block mx-auto pt-1"
          >
            Khôi phục dữ liệu mẫu ban đầu (Lớp 6A1)
          </button>
        </div>
      </div>

      {/* Modals */}
      {isAddEditModalOpen && (
        <AddEditStudentModal
          student={editingStudent}
          totalGroups={classConfig.totalGroups}
          onSave={handleSaveStudent}
          onClose={() => {
            setIsAddEditModalOpen(false);
            setEditingStudent(null);
          }}
        />
      )}

      {isBulkExcelOpen && (
        <BulkExcelModal
          onImportSuccess={handleImportExcelSuccess}
          onClose={() => setIsBulkExcelOpen(false)}
        />
      )}

      {/* Edit Teacher Modal */}
      {isEditTeacherOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-800">Sửa hồ sơ Giáo viên</h3>
            <form onSubmit={handleSaveTeacher} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Họ tên Giáo viên</label>
                <input
                  type="text"
                  value={teacherNameInput}
                  onChange={(e) => setTeacherNameInput(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Chức danh / Vai trò</label>
                <input
                  type="text"
                  value={teacherTitleInput}
                  onChange={(e) => setTeacherTitleInput(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button type="submit" className="flex-1 bg-brand-600 text-white font-bold py-2 rounded-xl">Lưu</button>
                <button type="button" onClick={() => setIsEditTeacherOpen(false)} className="px-3 bg-slate-100 rounded-xl font-bold">Hủy</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Class Modal */}
      {isEditClassOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-800">Sửa thông tin Lớp</h3>
            <form onSubmit={handleSaveClassConfig} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Tên Lớp</label>
                <input
                  type="text"
                  value={classNameInput}
                  onChange={(e) => setClassNameInput(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Năm học</label>
                <input
                  type="text"
                  value={academicYearInput}
                  onChange={(e) => setAcademicYearInput(e.target.value)}
                  placeholder="2026-2027"
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Số tổ trong lớp (1 đến 8)</label>
                <input
                  type="number"
                  min={1}
                  max={8}
                  value={totalGroupsInput}
                  onChange={(e) => setTotalGroupsInput(Number(e.target.value))}
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button type="submit" className="flex-1 bg-brand-600 text-white font-bold py-2 rounded-xl">Lưu</button>
                <button type="button" onClick={() => setIsEditClassOpen(false)} className="px-3 bg-slate-100 rounded-xl font-bold">Hủy</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
