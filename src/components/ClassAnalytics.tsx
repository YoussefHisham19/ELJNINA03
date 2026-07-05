import React, { useState, useEffect } from "react";
import { ClassItem, Student } from "../types";
import { 
  Users, 
  GraduationCap, 
  Calendar, 
  BookOpen, 
  Plus, 
  Trash2, 
  TrendingUp, 
  Activity, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Award,
  Leaf
} from "lucide-react";

export default function ClassAnalytics() {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form states for adding class
  const [showAddClass, setShowAddClass] = useState(false);
  const [newClassName, setNewClassName] = useState("");
  const [newClassSubject, setNewClassSubject] = useState("Math");
  const [newClassGrade, setNewClassGrade] = useState("Grade 10");
  const [newClassSchedule, setNewClassSchedule] = useState("");
  const [newClassStudentCount, setNewClassStudentCount] = useState("25");

  // Form states for adding student
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentGrade, setNewStudentGrade] = useState("85");
  const [newStudentAttendance, setNewStudentAttendance] = useState("95");
  const [newStudentEngagement, setNewStudentEngagement] = useState<"High" | "Medium" | "Low">("High");

  // New grade state for existing student
  const [studentQuizGrades, setStudentQuizGrades] = useState<{ [key: string]: string }>({});

  // Fetch all classes
  const fetchClasses = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/classes");
      const data = await res.json();
      if (data.success) {
        setClasses(data.classes);
        if (data.classes.length > 0 && !selectedClassId) {
          setSelectedClassId(data.classes[0].id);
        }
      } else {
        setError(data.error || "خطأ أثناء تحميل بيانات الفصول");
      }
    } catch (err) {
      setError("تعذر الاتصال بالخادم الرئيسي لتحميل الفصول.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleAddClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName.trim()) return;

    try {
      const res = await fetch("/api/classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newClassName,
          subject: newClassSubject,
          grade: newClassGrade,
          schedule: newClassSchedule || "غير محدد",
          studentCount: parseInt(newClassStudentCount, 10) || 0
        })
      });
      const data = await res.json();
      if (data.success) {
        setClasses([...classes, data.class]);
        setSelectedClassId(data.class.id);
        setNewClassName("");
        setNewClassSchedule("");
        setShowAddClass(false);
      }
    } catch (err) {
      alert("خطأ أثناء إضافة الفصل الجديد.");
    }
  };

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClassId || !newStudentName.trim()) return;

    try {
      const res = await fetch(`/api/classes/${selectedClassId}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newStudentName,
          initialGrade: parseFloat(newStudentGrade),
          attendance: parseFloat(newStudentAttendance),
          engagement: newStudentEngagement
        })
      });
      const data = await res.json();
      if (data.success) {
        // Update local class state
        setClasses(classes.map(c => c.id === selectedClassId ? data.updatedClass : c));
        setNewStudentName("");
        setNewStudentGrade("85");
        setNewStudentAttendance("95");
        setNewStudentEngagement("High");
      }
    } catch (err) {
      alert("خطأ أثناء إضافة الطالب.");
    }
  };

  const handleDeleteStudent = async (studentId: string) => {
    if (!selectedClassId) return;
    if (!confirm("هل أنت متأكد من حذف هذا الطالب من الفصل؟")) return;

    try {
      const res = await fetch(`/api/classes/${selectedClassId}/students/${studentId}`, {
        method: "DELETE"
      });
      const data = await res.json();
      if (data.success) {
        setClasses(classes.map(c => c.id === selectedClassId ? data.updatedClass : c));
      }
    } catch (err) {
      alert("خطأ أثناء حذف الطالب.");
    }
  };

  const handleAddStudentGrade = async (studentId: string) => {
    const gradeVal = studentQuizGrades[studentId];
    if (!gradeVal || isNaN(parseFloat(gradeVal))) return;

    try {
      const res = await fetch(`/api/classes/${selectedClassId}/students/${studentId}/grades`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grade: parseFloat(gradeVal) })
      });
      const data = await res.json();
      if (data.success) {
        setClasses(classes.map(c => c.id === selectedClassId ? data.updatedClass : c));
        setStudentQuizGrades({ ...studentQuizGrades, [studentId]: "" });
      }
    } catch (err) {
      alert("خطأ أثناء تسجيل الدرجة.");
    }
  };

  const selectedClass = classes.find(c => c.id === selectedClassId);

  // Helper to determine color based on performance
  const getPerformanceBadgeColor = (avg: number) => {
    if (avg >= 85) return "bg-emerald-500/20 text-emerald-300 border border-emerald-500/20";
    if (avg >= 70) return "bg-amber-500/20 text-amber-300 border border-amber-500/20";
    return "bg-rose-500/20 text-rose-300 border border-rose-500/20";
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">تحليلات رعاية الأوراق (الطلاب) وإدارة المجموعات</h2>
          <p className="text-sm text-stone-400 mt-1 font-medium">تتبع مستمر لمستوى ري ونمو أوراق شجر (الطلاب) الجنينة بصفة دورية.</p>
        </div>
        
        <button
          onClick={() => setShowAddClass(!showAddClass)}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-stone-950 font-black px-4 py-2.5 rounded-xl transition duration-200 shadow-lg shadow-amber-500/10 cursor-pointer"
        >
          <Plus size={18} />
          <span>إنشاء فصل/مجموعة جديدة</span>
        </button>
      </div>

      {/* Add Class Inline Form */}
      {showAddClass && (
        <form onSubmit={handleAddClass} className="bg-white border border-earth-200 p-6 rounded-2xl shadow-sm space-y-4 animate-fade-in">
          <h3 className="text-lg font-semibold text-forest-700">إضافة فصل دراسي أو مجموعة جديدة</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-forest-600 mb-1">اسم الفصل / المجموعة *</label>
              <input
                type="text"
                required
                placeholder="مثال: أولى ثانوي - ميكانيكا مجموعة أ"
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
                className="w-full text-sm bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-4 py-2.5 text-forest-700"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-forest-600 mb-1">المادة الدراسية</label>
              <select
                value={newClassSubject}
                onChange={(e) => setNewClassSubject(e.target.value)}
                className="w-full text-sm bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-3 py-2.5 text-forest-700"
              >
                <option value="Math">الرياضيات (Math)</option>
                <option value="Physics">الفيزياء (Physics)</option>
                <option value="Chemistry">الكيمياء (Chemistry)</option>
                <option value="Computer Science">حاسب آلي (Computer Science)</option>
                <option value="Arabic">اللغة العربية</option>
                <option value="English">اللغة الإنجليزية</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-forest-600 mb-1">المرحلة الدراسية</label>
              <select
                value={newClassGrade}
                onChange={(e) => setNewClassGrade(e.target.value)}
                className="w-full text-sm bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-3 py-2.5 text-forest-700"
              >
                <option value="Grade 10">الصف الأول الثانوي (Grade 10)</option>
                <option value="Grade 11">الصف الثاني الثانوي (Grade 11)</option>
                <option value="Grade 12">الصف الثالث الثانوي (Grade 12)</option>
                <option value="Other">مرحلة أخرى</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-forest-600 mb-1">مواعيد الحضور والمجموعة</label>
              <input
                type="text"
                placeholder="مثال: الأحد والثلاثاء من 4:00 إلى 6:00 مساءً"
                value={newClassSchedule}
                onChange={(e) => setNewClassSchedule(e.target.value)}
                className="w-full text-sm bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-4 py-2.5 text-forest-700"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-forest-600 mb-1">السعة المتوقعة للطلاب</label>
              <input
                type="number"
                value={newClassStudentCount}
                onChange={(e) => setNewClassStudentCount(e.target.value)}
                className="w-full text-sm bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-4 py-2.5 text-forest-700"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddClass(false)}
              className="text-sm font-medium text-forest-500 hover:text-forest-700 px-4 py-2 rounded-xl"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="bg-forest-600 hover:bg-forest-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition shadow-sm"
            >
              حفظ الفصل والبدء
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-forest-500"></div>
          <p className="text-forest-500 text-sm mt-4">جاري تحميل لوحة التحكم الذكية...</p>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 p-4 rounded-xl text-red-700 flex items-center gap-3">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Class Selector */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-sm font-bold text-earth-700 uppercase tracking-wider mb-2">قائمة الفصول المتاحة</h3>
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {classes.map((cls) => {
                const isSelected = cls.id === selectedClassId;
                return (
                  <button
                    key={cls.id}
                    onClick={() => setSelectedClassId(cls.id)}
                    className={`w-full text-right p-4 rounded-xl border transition-all duration-200 flex flex-col gap-1.5 ${
                      isSelected 
                        ? "bg-forest-500 border-forest-600 text-white shadow-md shadow-forest-500/10" 
                        : "bg-white border-earth-200 hover:bg-forest-50 text-forest-700"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-bold text-sm block truncate">{cls.name}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                        isSelected ? "bg-forest-600 text-white" : "bg-earth-100 text-earth-700"
                      }`}>
                        {cls.students.length} طالب
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs opacity-80">
                      <BookOpen size={12} />
                      <span>{cls.subject} • {cls.grade}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] mt-1 opacity-70">
                      <Clock size={11} />
                      <span className="truncate">{cls.schedule}</span>
                    </div>
                  </button>
                );
              })}
              {classes.length === 0 && (
                <div className="text-center p-8 bg-white border border-dashed border-earth-200 rounded-xl text-forest-400">
                  لا توجد فصول مضافة بعد.
                </div>
              )}
            </div>
          </div>

          {/* Detailed Analytics Stage */}
          <div className="lg:col-span-3 space-y-6">
            {selectedClass ? (
              <>
                {/* Active Class Title */}
                <div className="bg-white border border-earth-200 p-6 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold bg-forest-100 text-forest-600 border border-forest-200 px-3 py-1 rounded-full uppercase">
                      المجموعة النشطة
                    </span>
                    <h3 className="text-xl font-bold text-forest-700 mt-2">{selectedClass.name}</h3>
                    <p className="text-xs text-forest-500 mt-1 flex items-center gap-1.5">
                      <Calendar size={14} className="text-earth-500" />
                      <span>مواعيد الحضور: {selectedClass.schedule}</span>
                    </p>
                  </div>
                  
                  {/* KPI Pills */}
                  <div className="flex gap-4">
                    <div className="text-center bg-earth-50 border border-earth-100 px-4 py-2 rounded-xl">
                      <span className="block text-[11px] text-forest-500">متوسط الأداء</span>
                      <span className="text-lg font-mono font-bold text-forest-600">{selectedClass.performanceAvg}%</span>
                    </div>
                    <div className="text-center bg-earth-50 border border-earth-100 px-4 py-2 rounded-xl">
                      <span className="block text-[11px] text-forest-500">نسبة الحضور</span>
                      <span className="text-lg font-mono font-bold text-earth-700">{selectedClass.attendanceAvg}%</span>
                    </div>
                  </div>
                </div>

                {/* Performance Analytics Vector/SVG Section */}
                <div className="bg-white border border-earth-200 p-6 rounded-2xl shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-forest-700 flex items-center gap-2">
                      <TrendingUp size={16} className="text-forest-500" />
                      <span>مخطط توزيع المستويات ومعدل الحضور للطلاب</span>
                    </h4>
                    <span className="text-[11px] text-forest-400">محدث تلقائياً</span>
                  </div>

                  {/* HTML Custom Vector Bar Graph */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div className="border border-earth-100 rounded-xl p-4 bg-earth-50/50">
                      <span className="text-xs font-semibold text-forest-600 block mb-3">مستويات الطلاب (الدرجة المتوسطة لكل طالب)</span>
                      <div className="space-y-3">
                        {selectedClass.students.map((st, i) => {
                          const avgGrade = Math.round(st.grades.reduce((a, b) => a + b, 0) / st.grades.length);
                          return (
                            <div key={st.id} className="space-y-1">
                              <div className="flex justify-between text-xs">
                                <span className="font-medium text-forest-700">{st.name}</span>
                                <span className="font-mono font-semibold text-forest-500">{avgGrade}%</span>
                              </div>
                              <div className="w-full bg-white border border-earth-200 h-2.5 rounded-full overflow-hidden">
                                <div 
                                  className="bg-forest-500 h-full rounded-full transition-all duration-500" 
                                  style={{ width: `${avgGrade}%` }}
                                ></div>
                              </div>
                            </div>
                          );
                        })}
                        {selectedClass.students.length === 0 && (
                          <p className="text-xs text-forest-400 py-6 text-center">لا توجد سجلات كافية لرسم المستويات.</p>
                        )}
                      </div>
                    </div>

                    {/* Attendance KPI Distribution */}
                    <div className="border border-earth-100 rounded-xl p-4 bg-earth-50/50 flex flex-col justify-between">
                      <div>
                        <span className="text-xs font-semibold text-forest-600 block mb-3">تحليلات الالتزام والتفاعل</span>
                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div className="bg-white border border-earth-200 p-2.5 rounded-xl">
                            <span className="block text-[10px] text-forest-400">تفاعل عالٍ</span>
                            <span className="text-sm font-bold text-forest-600">
                              {selectedClass.students.filter(s => s.engagement === "High").length} طلاب
                            </span>
                          </div>
                          <div className="bg-white border border-earth-200 p-2.5 rounded-xl">
                            <span className="block text-[10px] text-forest-400">تفاعل متوسط</span>
                            <span className="text-sm font-bold text-earth-600">
                              {selectedClass.students.filter(s => s.engagement === "Medium").length} طلاب
                            </span>
                          </div>
                          <div className="bg-white border border-earth-200 p-2.5 rounded-xl">
                            <span className="block text-[10px] text-forest-400">تفاعل ضعيف</span>
                            <span className="text-sm font-bold text-red-700">
                              {selectedClass.students.filter(s => s.engagement === "Low").length} طلاب
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-earth-200/60 pt-4 mt-4 space-y-2">
                        <div className="flex items-center gap-2 text-xs text-forest-600">
                          <Award size={14} className="text-yellow-600" />
                          <span>أعلى طالب أداءً: <strong className="text-forest-700">{
                            selectedClass.students.length > 0 
                              ? selectedClass.students.reduce((prev, current) => {
                                  const prevAvg = prev.grades.reduce((a,b)=>a+b,0)/prev.grades.length;
                                  const currAvg = current.grades.reduce((a,b)=>a+b,0)/current.grades.length;
                                  return (prevAvg > currAvg) ? prev : current;
                                }).name
                              : "لا يوجد"
                          }</strong></span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-forest-600">
                          <Activity size={14} className="text-forest-500" />
                          <span>متوسط حضور الفصل: <strong className="text-earth-700">{selectedClass.attendanceAvg}%</strong></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Roster & Adding Students */}
                <div className="bg-white border border-earth-200 rounded-2xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-earth-100 flex items-center justify-between bg-white">
                    <h4 className="font-bold text-forest-700">سجل الطلاب والدرجات التفصيلية</h4>
                    <span className="text-xs text-forest-500">{selectedClass.students.length} طلاب مسجلين</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-right border-collapse">
                      <thead>
                        <tr className="bg-earth-50 text-xs font-semibold text-forest-600 border-b border-earth-100">
                          <th className="p-4">اسم الطالب</th>
                          <th className="p-4">الدرجات السابقة (الاختبارات)</th>
                          <th className="p-4">الالتزام بالحضور</th>
                          <th className="p-4">مستوى التفاعل</th>
                          <th className="p-4">رصد درجة جديدة</th>
                          <th className="p-4 text-center">إجراءات</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-earth-100 text-sm">
                        {selectedClass.students.map((student) => {
                          const avg = Math.round(student.grades.reduce((a,b) => a+b, 0) / student.grades.length) || 0;
                          return (
                            <tr key={student.id} className="hover:bg-earth-50/50 transition">
                              <td className="p-4 font-semibold text-forest-700">
                                <div className="flex items-center gap-2">
                                  <Leaf size={14} className="text-emerald-600" />
                                  <span>{student.name}</span>
                                </div>
                                <div className="text-[10px] text-forest-400 font-normal mr-5">آخر نشاط: {student.lastActive}</div>
                              </td>
                              <td className="p-4">
                                <div className="flex flex-wrap gap-1.5 items-center">
                                  {student.grades.map((g, idx) => (
                                    <span key={idx} className="bg-white border border-earth-200 text-xs text-forest-600 px-1.5 py-0.5 rounded font-mono">
                                      {g}
                                    </span>
                                  ))}
                                  <span className={`text-xs px-2 py-0.5 rounded-full font-bold ml-2 ${getPerformanceBadgeColor(avg)}`}>
                                    معدل {avg}%
                                  </span>
                                </div>
                              </td>
                              <td className="p-4 font-mono font-semibold text-earth-700">
                                {student.attendance}%
                              </td>
                              <td className="p-4">
                                <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold inline-block ${
                                  student.engagement === "High" 
                                    ? "bg-forest-100 text-forest-700" 
                                    : student.engagement === "Medium"
                                    ? "bg-amber-100 text-amber-700"
                                    : "bg-red-50 text-red-700"
                                }`}>
                                  {student.engagement === "High" ? "نشط جداً" : student.engagement === "Medium" ? "متوسط" : "بحاجة لدعم"}
                                </span>
                              </td>
                              <td className="p-4">
                                <div className="flex gap-1.5 max-w-[120px]">
                                  <input
                                    type="number"
                                    placeholder="درجة"
                                    value={studentQuizGrades[student.id] || ""}
                                    onChange={(e) => setStudentQuizGrades({
                                      ...studentQuizGrades,
                                      [student.id]: e.target.value
                                    })}
                                    className="w-full text-xs text-center border border-earth-200 bg-earth-50 rounded-lg px-1.5 py-1 text-forest-700 focus:outline-none focus:border-forest-500"
                                  />
                                  <button
                                    onClick={() => handleAddStudentGrade(student.id)}
                                    className="bg-forest-600 hover:bg-forest-700 text-white text-xs px-2 py-1 rounded-lg font-bold"
                                  >
                                    رصد
                                  </button>
                                </div>
                              </td>
                              <td className="p-4 text-center">
                                <button
                                  onClick={() => handleDeleteStudent(student.id)}
                                  className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 transition"
                                  title="حذف الطالب"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                        {selectedClass.students.length === 0 && (
                          <tr>
                            <td colSpan={6} className="p-8 text-center text-forest-400">
                              لا توجد طلاب مسجلين في هذا الفصل حالياً. استخدم النموذج أدناه لإضافة أول طالب.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Add Student Form */}
                  <div className="bg-earth-50/50 p-6 border-t border-earth-100">
                    <h5 className="font-bold text-sm text-forest-700 mb-3">تسجيل طالب جديد في هذا الفصل</h5>
                    <form onSubmit={handleAddStudent} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                      <div>
                        <label className="block text-[11px] font-medium text-forest-600 mb-1">اسم الطالب رباعي *</label>
                        <input
                          type="text"
                          required
                          placeholder="مثال: محمد السيد محمد"
                          value={newStudentName}
                          onChange={(e) => setNewStudentName(e.target.value)}
                          className="w-full text-xs bg-white border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-3 py-2 text-forest-700"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-forest-600 mb-1">الدرجة الافتتاحية (من 100)</label>
                        <input
                          type="number"
                          value={newStudentGrade}
                          onChange={(e) => setNewStudentGrade(e.target.value)}
                          className="w-full text-xs bg-white border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-3 py-2 text-forest-700"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-forest-600 mb-1">الحضور المبدئي %</label>
                        <input
                          type="number"
                          value={newStudentAttendance}
                          onChange={(e) => setNewStudentAttendance(e.target.value)}
                          className="w-full text-xs bg-white border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-3 py-2 text-forest-700"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-forest-600 mb-1">مستوى التفاعل</label>
                        <select
                          value={newStudentEngagement}
                          onChange={(e) => setNewStudentEngagement(e.target.value as any)}
                          className="w-full text-xs bg-white border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-2 py-2 text-forest-700"
                        >
                          <option value="High">نشط جداً (High)</option>
                          <option value="Medium">متوسط (Medium)</option>
                          <option value="Low">خامل (Low)</option>
                        </select>
                      </div>
                      <div className="md:col-span-4 flex justify-end">
                        <button
                          type="submit"
                          className="flex items-center gap-2 bg-earth-700 hover:bg-earth-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition shadow-sm"
                        >
                          <Plus size={14} />
                          <span>إضافة الطالب للفصل</span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white border border-earth-200 p-12 rounded-2xl text-center space-y-4 shadow-sm">
                <Users size={48} className="mx-auto text-forest-300" />
                <h3 className="text-lg font-bold text-forest-700">لم يتم اختيار أي مجموعة دراسية بعد</h3>
                <p className="text-sm text-forest-500 max-w-md mx-auto">
                  يرجى تحديد مجموعة من القائمة الجانبية أو النقر على "إنشاء فصل جديد" للبدء في تتبع أداء ودرجات طلابك.
                </p>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
