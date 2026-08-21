import React, { useState } from "react";
import { ShieldCheck, Lock, AlertTriangle, Key, LogIn, CheckCircle2, UserCheck, HelpCircle } from "lucide-react";

export default function AccessGateModal({ teacher, onVerifySuccess, onClose }) {
  const [googleEmail, setGoogleEmail] = useState(teacher.email || "");
  const [isVerifying, setIsVerifying] = useState(false);
  const [simulatedStatus, setSimulatedStatus] = useState(teacher.accessStatus);

  const handleSimulateGoogleLogin = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      if (googleEmail.toLowerCase().includes("lock")) {
        setSimulatedStatus("LOCKED");
      } else if (googleEmail.toLowerCase().includes("revoke")) {
        setSimulatedStatus("REVOKED");
      } else if (googleEmail.toLowerCase().includes("unregistered") || !googleEmail.includes("@")) {
        setSimulatedStatus("UNREGISTERED");
      } else {
        setSimulatedStatus("ACTIVE");
        onVerifySuccess({
          ...teacher,
          email: googleEmail,
          accessStatus: "ACTIVE",
        });
      }
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-100 animate-in fade-in zoom-in duration-200">
        {/* Modal Banner Header */}
        <div className="gradient-banner p-6 text-white text-center relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
          <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-3 border border-white/30 shadow-inner">
            <ShieldCheck className="w-9 h-9 text-white" />
          </div>
          <h2 className="text-xl font-bold">Xác minh Quyền truy cập (Access Gate)</h2>
          <p className="text-sm text-blue-100 mt-1">Hệ thống Trợ lý chủ nhiệm — Trường THCS Khánh Hà</p>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Email Input Form */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Tài khoản Google của Giáo viên
            </label>
            <div className="relative">
              <input
                type="email"
                value={googleEmail}
                onChange={(e) => setGoogleEmail(e.target.value)}
                placeholder="vd: domung.thcs@gmail.com"
                className="w-full px-4 py-3 pl-11 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium text-slate-800"
              />
              <LogIn className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
            </div>
            <p className="text-xs text-slate-500 mt-1.5">
              Hệ thống sẽ đối chiếu email Google của thầy/cô với danh sách phân quyền do Admin cấp phép.
            </p>
          </div>

          {/* Verification Status Cards */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Trạng thái tài khoản của bạn:
            </h4>

            {simulatedStatus === "ACTIVE" && (
              <div className="flex items-start p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 mr-3 shrink-0" />
                <div>
                  <h5 className="font-semibold text-sm">✅ Được phép (Active)</h5>
                  <p className="text-xs text-emerald-700 mt-0.5">Tài khoản hợp lệ. Vào thẳng ứng dụng quản lý lớp học.</p>
                </div>
              </div>
            )}

            {simulatedStatus === "LOCKED" && (
              <div className="flex items-start p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900">
                <Lock className="w-5 h-5 text-amber-600 mt-0.5 mr-3 shrink-0" />
                <div>
                  <h5 className="font-semibold text-sm">⏸️ Tạm khóa (Tối đa 2 trình duyệt)</h5>
                  <p className="text-xs text-amber-800 mt-0.5">Tài khoản đang được đăng nhập trên quá 2 thiết bị/trình duyệt. Liên hệ Admin để đặt lại thiết bị.</p>
                </div>
              </div>
            )}

            {simulatedStatus === "REVOKED" && (
              <div className="flex items-start p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-900">
                <AlertTriangle className="w-5 h-5 text-rose-600 mt-0.5 mr-3 shrink-0" />
                <div>
                  <h5 className="font-semibold text-sm">🚫 Quyền bị thu hồi</h5>
                  <p className="text-xs text-rose-800 mt-0.5">Tài khoản đã hết thời hạn hoặc bị khóa tạm thời. Vui lòng liên hệ Admin để mở lại miễn phí.</p>
                </div>
              </div>
            )}

            {simulatedStatus === "UNREGISTERED" && (
              <div className="flex items-start p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-blue-900">
                <HelpCircle className="w-5 h-5 text-blue-600 mt-0.5 mr-3 shrink-0" />
                <div>
                  <h5 className="font-semibold text-sm">❓ Chưa có quyền truy cập</h5>
                  <p className="text-xs text-blue-800 mt-0.5">Bấm "Xác minh bằng Google" 1 lần để kết nối Firebase hoặc đăng ký qua Form hỗ trợ Zalo.</p>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleSimulateGoogleLogin}
              disabled={isVerifying}
              className="flex-1 bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-brand-500/30 transition flex items-center justify-center gap-2"
            >
              {isVerifying ? (
                <span>Đang kết nối Firebase...</span>
              ) : (
                <>
                  <UserCheck className="w-5 h-5" />
                  <span>Xác minh bằng Google</span>
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
