import React, { useState } from "react";
import { X, Download, FileSpreadsheet, CheckCircle2, AlertCircle } from "lucide-react";
import { excelService } from "../../services/excelService";

export default function BulkExcelModal({ onImportSuccess, onClose }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successCount, setSuccessCount] = useState(0);

  const handleDownloadTemplate = () => {
    excelService.downloadTemplate();
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsProcessing(true);
    setErrorMsg("");

    try {
      const parsedStudents = await excelService.parseExcelFile(file);
      setIsProcessing(false);
      setSuccessCount(parsedStudents.length);
      setTimeout(() => {
        onImportSuccess(parsedStudents);
      }, 1200);
    } catch (err) {
      setIsProcessing(false);
      setErrorMsg(err.message || "Lỗi khi nhập file Excel.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-100 animate-in fade-in zoom-in duration-200">
        <div className="gradient-banner p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition text-white"
          >
            <X className="w-5 h-5" />
          </button>
          <h3 className="text-xl font-bold">Nhập Danh Sách từ Excel</h3>
          <p className="text-xs text-blue-100 mt-1">Tự động nhận diện cột (Họ tên, Ngày sinh, Tổ, SĐT...)</p>
        </div>

        <div className="p-6 space-y-5">
          {/* Download Template Button */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
            <div>
              <h5 className="font-bold text-xs text-slate-800">Chưa có file mẫu?</h5>
              <p className="text-[11px] text-slate-500">Tải file Excel mẫu chuẩn cấu trúc tại đây</p>
            </div>
            <button
              onClick={handleDownloadTemplate}
              className="px-3 py-2 bg-white hover:bg-slate-100 text-brand-600 font-bold text-xs rounded-xl border border-brand-200 transition flex items-center gap-1.5 shadow-2xs"
            >
              <Download className="w-4 h-4" />
              <span>Tải mẫu</span>
            </button>
          </div>

          {/* Upload Drop Area */}
          <div className="border-2 border-dashed border-slate-200 hover:border-brand-400 rounded-2xl p-6 text-center bg-white transition cursor-pointer relative">
            <input
              type="file"
              accept=".xlsx, .xls"
              onChange={handleFileUpload}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            <FileSpreadsheet className="w-12 h-12 text-brand-500 mx-auto mb-2" />
            <h4 className="font-bold text-xs text-slate-800">Bấm để chọn file Excel (.xlsx)</h4>
            <p className="text-[10px] text-slate-400 mt-1">Hệ thống thông minh tự nhận diện mọi tiêu đề cột</p>
          </div>

          {/* Messages */}
          {isProcessing && <p className="text-xs text-brand-600 font-bold text-center">Đang phân tích dữ liệu Excel...</p>}

          {successCount > 0 && (
            <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-bold text-center flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Đã nhập thành công {successCount} học sinh vào lớp!</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 bg-rose-50 text-rose-800 rounded-xl text-xs font-bold text-center flex items-center justify-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
