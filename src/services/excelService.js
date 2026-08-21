import * as XLSX from "xlsx";

export const excelService = {
  // Generate & Download Excel Template for Teachers
  downloadTemplate() {
    const templateData = [
      {
        "Mã SBD": "101",
        "Họ và tên": "Nguyễn Văn Anh",
        "Giới tính": "Nam",
        "Ngày sinh": "2015-05-15",
        "Tổ": "1",
        "Chức vụ/Vai trò": "Lớp trưởng",
        "Họ tên Phụ huynh": "Nguyễn Văn Hùng",
        "SĐT Phụ huynh": "0912345678",
      },
      {
        "Mã SBD": "102",
        "Họ và tên": "Trần Thị Mai",
        "Giới tính": "Nữ",
        "Ngày sinh": "2015-08-20",
        "Tổ": "2",
        "Chức vụ/Vai trò": "Thành viên",
        "Họ tên Phụ huynh": "Trần Thị Lan",
        "SĐT Phụ huynh": "0987654321",
      },
    ];

    const ws = XLSX.utils.json_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Mau_Danh_Sach_Hoc_Sinh");
    XLSX.writeFile(wb, "Mau_Danh_Sach_Hoc_Sinh_5A4.xlsx");
  },

  // Parse Excel File with Smart Column Auto-Detection
  async parseExcelFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: "array" });
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          const rawRows = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

          if (rawRows.length === 0) {
            reject(new Error("File Excel trống hoặc không có dữ liệu hợp lệ."));
            return;
          }

          // Smart auto-mapping keys
          const mappedStudents = rawRows.map((row, idx) => {
            const keys = Object.keys(row);
            
            const findKey = (patterns) => {
              return keys.find((k) =>
                patterns.some((p) => k.toLowerCase().replace(/\s+/g, "").includes(p))
              );
            };

            const codeKey = findKey(["mã", "sbd", "stt", "sốbáodanh"]);
            const nameKey = findKey(["họvàtên", "họtên", "tên", "fullname"]);
            const genderKey = findKey(["giớitính", "phái", "gender"]);
            const dobKey = findKey(["ngày sinh", "ngàysinh", "dob", "nămsinh"]);
            const groupKey = findKey(["tổ", "nhóm", "group"]);
            const roleKey = findKey(["chứcvụ", "vaitrò", "nhiệmvụ", "chức"]);
            const parentKey = findKey(["phụhuynh", "tênbốmẹ", "bốmẹ"]);
            const phoneKey = findKey(["sđt", "điệnthoại", "phone"]);

            const fullName = nameKey ? String(row[nameKey]).trim() : `Học sinh ${idx + 1}`;
            const groupNum = groupKey ? parseInt(String(row[groupKey]).replace(/\D/g, ""), 10) || 1 : 1;
            const initials = fullName
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(-2)
              .toUpperCase();

            const colors = [
              "bg-blue-600",
              "bg-emerald-500",
              "bg-amber-500",
              "bg-rose-500",
              "bg-purple-600",
              "bg-teal-600",
            ];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];

            return {
              id: `std-imp-${Date.now()}-${idx}`,
              code: codeKey ? String(row[codeKey]).trim() : String(100 + idx),
              fullName,
              gender: genderKey ? String(row[genderKey]).trim() : "Nam",
              dob: dobKey ? String(row[dobKey]).trim() : "2015-01-01",
              group: Math.max(1, Math.min(8, groupNum)),
              role: roleKey ? String(row[roleKey]).trim() : "Thành viên",
              totalPoints: 0,
              weekPoints: 0,
              streakDays: 0,
              strengths: ["Chăm chỉ"],
              parentName: parentKey ? String(row[parentKey]).trim() : "",
              parentPhone: phoneKey ? String(row[phoneKey]).trim() : "",
              accessCode: `LHHP-5A4-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
              attendance: "PRESENT",
              avatarColor: randomColor,
              initials,
            };
          });

          resolve(mappedStudents);
        } catch (err) {
          reject(new Error("Không thể đọc cấu trúc file Excel. Vui lòng kiểm tra lại định dạng."));
        }
      };
      reader.onerror = () => reject(new Error("Lỗi khi mở file Excel."));
      reader.readAsArrayBuffer(file);
    });
  },

  // Export Current Student Score Report to Excel
  exportReport(students, classConfig) {
    const reportData = students.map((s, idx) => ({
      "STT": idx + 1,
      "SBD": s.code,
      "Họ và tên": s.fullName,
      "Giới tính": s.gender,
      "Tổ": `Tổ ${s.group}`,
      "Vai trò": s.role,
      "Điểm tích lũy tổng": s.totalPoints,
      "Điểm tuần hiện tại": s.weekPoints,
      "Chuỗi ngày tốt": `${s.streakDays} ngày`,
      "Trạng thái điểm danh": s.attendance === "PRESENT" ? "Có mặt" : s.attendance === "LATE" ? "Đi muộn" : "Vắng",
      "Phụ huynh": s.parentName,
      "SĐT Phụ huynh": s.parentPhone,
      "Mã Cổng Phụ Huynh": s.accessCode,
    }));

    const ws = XLSX.utils.json_to_sheet(reportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Bao_Cao_Diem_Lop");
    XLSX.writeFile(wb, `Bao_Cao_Lop_${classConfig.className}_Tuan${classConfig.currentWeek}.xlsx`);
  },
};
