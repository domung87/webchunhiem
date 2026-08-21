import {
  initialTeacher,
  initialClassConfig,
  initialStudents,
  initialPointCategories,
  initialRewards,
  initialActivities,
} from "../data/initialData";

const KEYS = {
  TEACHER: "lhhp_teacher",
  CLASS_CONFIG: "lhhp_class_config",
  STUDENTS: "lhhp_students",
  CATEGORIES: "lhhp_categories",
  REWARDS: "lhhp_rewards",
  ACTIVITIES: "lhhp_activities",
};

export const storageService = {
  // Get all state
  loadAllData() {
    try {
      const teacher = JSON.parse(localStorage.getItem(KEYS.TEACHER)) || initialTeacher;
      const classConfig = JSON.parse(localStorage.getItem(KEYS.CLASS_CONFIG)) || initialClassConfig;
      const students = JSON.parse(localStorage.getItem(KEYS.STUDENTS)) || initialStudents;
      const categories = JSON.parse(localStorage.getItem(KEYS.CATEGORIES)) || initialPointCategories;
      const rewards = JSON.parse(localStorage.getItem(KEYS.REWARDS)) || initialRewards;
      const activities = JSON.parse(localStorage.getItem(KEYS.ACTIVITIES)) || initialActivities;

      return { teacher, classConfig, students, categories, rewards, activities };
    } catch (error) {
      console.error("Error loading data from localStorage:", error);
      return {
        teacher: initialTeacher,
        classConfig: initialClassConfig,
        students: initialStudents,
        categories: initialPointCategories,
        rewards: initialRewards,
        activities: initialActivities,
      };
    }
  },

  // Save specific entities
  saveTeacher(teacher) {
    localStorage.setItem(KEYS.TEACHER, JSON.stringify(teacher));
  },

  saveClassConfig(config) {
    localStorage.setItem(KEYS.CLASS_CONFIG, JSON.stringify(config));
  },

  saveStudents(students) {
    localStorage.setItem(KEYS.STUDENTS, JSON.stringify(students));
  },

  saveCategories(categories) {
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(categories));
  },

  saveRewards(rewards) {
    localStorage.setItem(KEYS.REWARDS, JSON.stringify(rewards));
  },

  saveActivities(activities) {
    localStorage.setItem(KEYS.ACTIVITIES, JSON.stringify(activities));
  },

  // Export JSON Backup
  exportBackupJSON(data) {
    const backupObj = {
      version: "1.0",
      exportedAt: new Date().toISOString(),
      ...data,
    };
    const jsonStr = JSON.stringify(backupObj, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Backup_LopHanhPhuc_${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  // Restore from JSON File
  async importBackupJSON(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target.result);
          if (parsed.students && parsed.classConfig) {
            if (parsed.teacher) this.saveTeacher(parsed.teacher);
            if (parsed.classConfig) this.saveClassConfig(parsed.classConfig);
            if (parsed.students) this.saveStudents(parsed.students);
            if (parsed.categories) this.saveCategories(parsed.categories);
            if (parsed.rewards) this.saveRewards(parsed.rewards);
            if (parsed.activities) this.saveActivities(parsed.activities);
            resolve(parsed);
          } else {
            reject(new Error("File JSON không hợp lệ hoặc thiếu dữ liệu bắt buộc."));
          }
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = () => reject(new Error("Lỗi khi đọc file backup."));
      reader.readAsText(file);
    });
  },

  // Reset to initial demo data
  resetToSampleData() {
    localStorage.setItem(KEYS.TEACHER, JSON.stringify(initialTeacher));
    localStorage.setItem(KEYS.CLASS_CONFIG, JSON.stringify(initialClassConfig));
    localStorage.setItem(KEYS.STUDENTS, JSON.stringify(initialStudents));
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(initialPointCategories));
    localStorage.setItem(KEYS.REWARDS, JSON.stringify(initialRewards));
    localStorage.setItem(KEYS.ACTIVITIES, JSON.stringify(initialActivities));
    return this.loadAllData();
  },
};
