import React, { useState, useEffect } from "react";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import AccessGateModal from "./components/layout/AccessGateModal";

import DashboardView from "./components/dashboard/DashboardView";
import StudentListView from "./components/students/StudentListView";
import PointGardenView from "./components/garden/PointGardenView";
import GroupCompetitionView from "./components/competition/GroupCompetitionView";
import RewardStoreView from "./components/rewards/RewardStoreView";
import LuckyWheelView from "./components/wheel/LuckyWheelView";
import AttendanceView from "./components/attendance/AttendanceView";
import HonorRollView from "./components/honor/HonorRollView";
import ParentPortalView from "./components/parent/ParentPortalView";
import ClassManagementView from "./components/management/ClassManagementView";

import { storageService } from "./services/storageService";
import { HelpCircle, Sparkles, ShieldCheck, Heart } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Loaded States
  const [teacher, setTeacher] = useState(null);
  const [classConfig, setClassConfig] = useState(null);
  const [students, setStudents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [rewards, setRewards] = useState([]);
  const [activities, setActivities] = useState([]);

  // Initial Load from Storage
  useEffect(() => {
    const data = storageService.loadAllData();
    setTeacher(data.teacher);
    setClassConfig(data.classConfig);
    setStudents(data.students);
    setCategories(data.categories);
    setRewards(data.rewards);
    setActivities(data.activities);
  }, []);

  // Save to Storage on State Updates
  useEffect(() => {
    if (teacher) storageService.saveTeacher(teacher);
  }, [teacher]);

  useEffect(() => {
    if (classConfig) storageService.saveClassConfig(classConfig);
  }, [classConfig]);

  useEffect(() => {
    if (students.length > 0) storageService.saveStudents(students);
  }, [students]);

  useEffect(() => {
    if (categories.length > 0) storageService.saveCategories(categories);
  }, [categories]);

  useEffect(() => {
    if (rewards.length > 0) storageService.saveRewards(rewards);
  }, [rewards]);

  useEffect(() => {
    if (activities.length > 0) storageService.saveActivities(activities);
  }, [activities]);

  if (!teacher || !classConfig) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F7FE]">
        <div className="text-center font-bold text-brand-600 animate-pulse">
          Đang khởi tạo ứng dụng Trợ Lý Chủ Nhiệm...
        </div>
      </div>
    );
  }

  const tabLabels = {
    dashboard: "Tổng quan",
    students: "Danh sách học sinh",
    garden: "Vườn điểm tốt",
    competition: "Thi đua tổ",
    rewards: "Đổi phần thưởng",
    wheel: "Gọi tên ngẫu nhiên",
    attendance: "Chuyên cần",
    honor: "Bảng vàng vinh danh",
    parent: "Cổng phụ huynh",
    help: "Trợ giúp & Hướng dẫn",
    management: "Quản lý lớp học",
  };

  return (
    <div className="flex min-h-screen bg-[#F4F7FE]">
      {/* Left Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        teacher={teacher}
        classConfig={classConfig}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        <Header
          activeTabLabel={tabLabels[activeTab]}
          schoolName={classConfig.schoolName}
          className={classConfig.className}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          teacher={teacher}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
        />

        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
          {activeTab === "dashboard" && (
            <DashboardView
              teacher={teacher}
              classConfig={classConfig}
              setClassConfig={setClassConfig}
              students={students}
              activities={activities}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === "students" && (
            <StudentListView
              students={students}
              activities={activities}
              classConfig={classConfig}
              teacher={teacher}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === "garden" && (
            <PointGardenView
              students={students}
              setStudents={setStudents}
              categories={categories}
              setCategories={setCategories}
              activities={activities}
              setActivities={setActivities}
              classConfig={classConfig}
            />
          )}

          {activeTab === "competition" && (
            <GroupCompetitionView
              students={students}
              classConfig={classConfig}
              setClassConfig={setClassConfig}
            />
          )}

          {activeTab === "rewards" && (
            <RewardStoreView
              rewards={rewards}
              setRewards={setRewards}
              students={students}
              setStudents={setStudents}
              activities={activities}
              setActivities={setActivities}
            />
          )}

          {activeTab === "wheel" && (
            <LuckyWheelView
              students={students}
              classConfig={classConfig}
            />
          )}

          {activeTab === "attendance" && (
            <AttendanceView
              students={students}
              setStudents={setStudents}
              classConfig={classConfig}
            />
          )}

          {activeTab === "honor" && (
            <HonorRollView
              students={students}
              classConfig={classConfig}
            />
          )}

          {activeTab === "parent" && (
            <ParentPortalView
              students={students}
              setStudents={setStudents}
              teacher={teacher}
              classConfig={classConfig}
              activities={activities}
            />
          )}

          {activeTab === "help" && (
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-soft space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-800">Hướng dẫn sử dụng & Trợ giúp</h2>
                  <p className="text-xs text-slate-500">Ứng dụng Trợ lý chủ nhiệm — Trường THCS Khánh Hà</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs space-y-2">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-slate-800 text-sm mb-1">1. Điểm danh & Vườn điểm tốt</h4>
                  <p className="text-slate-600">Thầy/Cô chỉ cần vào mục Vườn điểm tốt, chọn 1 hoặc nhiều học sinh và bấm biểu tượng tiêu chí điểm để tích điểm nhanh chóng.</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-slate-800 text-sm mb-1">2. Vòng quay ngẫu nhiên</h4>
                  <p className="text-slate-600">Hỗ trợ chế độ Toàn Màn Hình với âm thanh sinh động khi chiếu lên Tivi hoặc bảng lớn của lớp học.</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-slate-800 text-sm mb-1">3. Cổng thông tin phụ huynh</h4>
                  <p className="text-slate-600">Gửi mã tra cứu LHHP-XXXX-XXXX cho phụ huynh để gia đình chủ động theo dõi hành trình rèn luyện của con em.</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-slate-800 text-sm mb-1">4. Sao lưu & Nhập Excel</h4>
                  <p className="text-slate-600">Thầy/Cô có thể tải file Excel mẫu để nhập cả danh sách lớp hoặc tải file JSON sao lưu định kỳ để bảo đảm an toàn dữ liệu 100%.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "management" && (
            <ClassManagementView
              teacher={teacher}
              setTeacher={setTeacher}
              classConfig={classConfig}
              setClassConfig={setClassConfig}
              students={students}
              setStudents={setStudents}
              activities={activities}
              setActivities={setActivities}
            />
          )}
        </main>
      </div>

      {/* Access Gate Modal */}
      {isAuthModalOpen && (
        <AccessGateModal
          teacher={teacher}
          onVerifySuccess={(updatedTeacher) => {
            setTeacher(updatedTeacher);
            setIsAuthModalOpen(false);
          }}
          onClose={() => setIsAuthModalOpen(false)}
        />
      )}
    </div>
  );
}
