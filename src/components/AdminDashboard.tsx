import React, { useState, useEffect } from "react";
import { ClassItem } from "../types";
import { 
  ShieldCheck, 
  Leaf, 
  Sprout, 
  TreePine, 
  Trees, 
  Users, 
  TrendingUp, 
  Award, 
  Activity, 
  CheckCircle, 
  PlusCircle, 
  Sparkles,
  BarChart3,
  Calendar,
  Layers,
  ArrowRight,
  DollarSign,
  TrendingDown,
  Coins,
  Receipt,
  Plus,
  Trash2,
  Settings2,
  FileSpreadsheet,
  UserCheck,
  AlertTriangle,
  Calculator,
  Percent,
  Briefcase,
  Search,
  FileText,
  X,
  Printer
} from "lucide-react";

interface AdminDashboardProps {
  classes: ClassItem[];
  onBackToApp?: () => void;
}

// Interface for custom items in our ledger
interface FinancialLog {
  id: string;
  name: string;
  amount: number;
  type: "expense" | "income";
  category: "Rent" | "Utilities" | "Assistants" | "Printing" | "OtherIncome" | "Miscellaneous";
  date: string;
}

interface TeacherFinancial {
  id: string;
  name: string;
  subject: string;
  status: "Seed" | "Sapling";
  baseSalary: number; // For Trainee/Seed
  splitPercentage: number; // For Sapling/Active (e.g. 60%)
  assignedClassIds: string[];
}

interface StudentBill {
  id: string;
  name: string;
  className: string;
  classId: string;
  subject: string;
  rate: number; // monthly rate
  status: "Paid" | "Unpaid";
  lastPaid: string;
}

export default function AdminDashboard({ classes, onBackToApp }: AdminDashboardProps) {
  // Navigation tabs for the financial console
  const [activeSubTab, setActiveSubTab] = useState<"overview" | "billing" | "payroll" | "ledger" | "projections">("overview");

  // 1. STATE FOR OPERATING EXPENSES & LEDGER
  const [financialLogs, setFinancialLogs] = useState<FinancialLog[]>([
    { id: "f-1", name: "إيجار مقر سنتر الشجرة الرئيسي", amount: 7500, type: "expense", category: "Rent", date: "2026-07-01" },
    { id: "f-2", name: "يومية طاقم المساعدين (مساعدي الأستاذ يوسف)", amount: 3200, type: "expense", category: "Assistants", date: "2026-07-03" },
    { id: "f-3", name: "فاتورة الكهرباء والتكييفات للسنتر", amount: 1450, type: "expense", category: "Utilities", date: "2026-07-02" },
    { id: "f-4", name: "طباعة ملازم ومذكرات المنهج الجديد", amount: 1800, type: "expense", category: "Printing", date: "2026-07-04" },
    { id: "f-5", name: "أرباح مبيعات الكافيتريا والمذكرات الإضافية", amount: 2400, type: "income", category: "OtherIncome", date: "2026-07-04" },
  ]);

  // Form states for ledger
  const [newLogName, setNewLogName] = useState("");
  const [newLogAmount, setNewLogAmount] = useState<number | "">("");
  const [newLogType, setNewLogType] = useState<"expense" | "income">("expense");
  const [newLogCategory, setNewLogCategory] = useState<FinancialLog["category"]>("Miscellaneous");

  // 2. STATE FOR TEACHER PAYROLL & PROFIT SHARING
  const [teachers, setTeachers] = useState<TeacherFinancial[]>([
    { id: "t-1", name: "أ. يوسف هشام", subject: "رياضيات", status: "Sapling", baseSalary: 2000, splitPercentage: 70, assignedClassIds: ["c-1"] },
    { id: "t-2", name: "أ. محمد عبد الرحمن", subject: "فيزياء", status: "Sapling", baseSalary: 2000, splitPercentage: 60, assignedClassIds: [] },
    { id: "t-3", name: "أ. سارة أحمد", subject: "كيمياء", status: "Seed", baseSalary: 2500, splitPercentage: 40, assignedClassIds: [] },
    { id: "t-4", name: "أ. محمود الكردي", subject: "أحياء", status: "Seed", baseSalary: 1800, splitPercentage: 40, assignedClassIds: [] },
  ]);

  const [selectedTeacherPayslip, setSelectedTeacherPayslip] = useState<TeacherFinancial | null>(null);

  // Form states for adding new teacher (grafting seed)
  const [showAddTeacher, setShowAddTeacher] = useState(false);
  const [newTeacherName, setNewTeacherName] = useState("");
  const [newTeacherSubject, setNewTeacherSubject] = useState("كيمياء");
  const [newTeacherStatus, setNewTeacherStatus] = useState<"Seed" | "Sapling">("Seed");
  const [newTeacherBaseSalary, setNewTeacherBaseSalary] = useState(2000);
  const [newTeacherSplit, setNewTeacherSplit] = useState(60);

  // 3. STATE FOR STUDENT BILLING & FEES
  const [studentBills, setStudentBills] = useState<StudentBill[]>([]);
  const [searchStudent, setSearchStudent] = useState("");
  const [filterPaidStatus, setFilterPaidStatus] = useState<"all" | "Paid" | "Unpaid">("all");
  const [selectedInvoice, setSelectedInvoice] = useState<StudentBill | null>(null);

  // 4. STATE FOR PROJECTIONS SIMULATOR
  const [projStudents, setProjStudents] = useState(120);
  const [projPricePerSession, setProjPricePerSession] = useState(80);
  const [projSessionsPerMonth, setProjSessionsPerMonth] = useState(8);
  const [projTeacherCut, setProjTeacherCut] = useState(60);
  const [projRentCost, setProjRentCost] = useState(5000);
  const [projAssistantsCost, setProjAssistantsCost] = useState(3000);

  // Initialize student billing state dynamically from registered class lists or mock data
  useEffect(() => {
    if (classes && classes.length > 0) {
      const bills: StudentBill[] = [];
      classes.forEach((c) => {
        c.students.forEach((s) => {
          bills.push({
            id: s.id,
            name: s.name,
            className: c.name,
            classId: c.id,
            subject: c.subject,
            rate: 350, // default EGP subscription per month
            status: s.attendance >= 80 ? "Paid" : "Unpaid", // dynamic based on regular attendance
            lastPaid: s.attendance >= 80 ? "2026-07-02" : "---",
          });
        });
      });
      setStudentBills(bills);
    } else {
      // Fallback Seed data
      setStudentBills([
        { id: "s-1", name: "مريم أحمد علي", className: "الصف الأول الثانوي - مجموعة أ", classId: "c-1", subject: "رياضيات", rate: 350, status: "Paid", lastPaid: "2026-07-02" },
        { id: "s-2", name: "عمر خالد محمود", className: "الصف الأول الثانوي - مجموعة أ", classId: "c-1", subject: "رياضيات", rate: 350, status: "Unpaid", lastPaid: "---" },
        { id: "s-3", name: "أحمد محمد إبراهيم", className: "الصف الأول الثانوي - مجموعة أ", classId: "c-1", subject: "رياضيات", rate: 350, status: "Paid", lastPaid: "2026-07-01" },
        { id: "s-4", name: "جنى حسام الدين", className: "الصف الثاني الثانوي - مجموعة ب", classId: "c-2", subject: "كيمياء", rate: 400, status: "Paid", lastPaid: "2026-07-03" },
        { id: "s-5", name: "يوسف شريف عبد القادر", className: "الصف الثاني الثانوي - مجموعة ب", classId: "c-2", subject: "كيمياء", rate: 400, status: "Unpaid", lastPaid: "---" },
        { id: "s-6", name: "خديجة عمر المنشاوي", className: "الصف الثاني الثانوي - مجموعة ب", classId: "c-2", subject: "كيمياء", rate: 400, status: "Paid", lastPaid: "2026-07-04" },
        { id: "s-7", name: "عبد الرحمن هاني سعد", className: "مجموعة لغات المتميزين", classId: "c-3", subject: "فيزياء", rate: 500, status: "Unpaid", lastPaid: "---" },
        { id: "s-8", name: "أميرة محمد عبد العزيز", className: "مجموعة لغات المتميزين", classId: "c-3", subject: "فيزياء", rate: 500, status: "Paid", lastPaid: "2026-06-30" },
      ]);
    }
  }, [classes]);

  // FINANCIAL SUMS CALCULATOR ENGINE
  // 1. Total revenues from paid student fees
  const totalStudentRevenues = studentBills
    .filter(b => b.status === "Paid")
    .reduce((sum, b) => sum + b.rate, 0);

  // 2. Extra income logged in the ledger
  const totalLedgerIncomes = financialLogs
    .filter(l => l.type === "income")
    .reduce((sum, l) => sum + l.amount, 0);

  // Total Gross revenue (إجمالي المقبوضات)
  const grossRevenue = totalStudentRevenues + totalLedgerIncomes;

  // 3. Operating expenses logged in ledger (Rent, utility, assistant wages, printing)
  const totalLedgerExpenses = financialLogs
    .filter(l => l.type === "expense")
    .reduce((sum, l) => sum + l.amount, 0);

  // 4. Calculated Teacher Shares & Trainee Payroll
  // For each teacher, calculate their payouts:
  // - "Seed" gets base Trainee salary
  // - "Sapling" gets splitPercentage % of their assigned classes' actual collection
  const calculateTeacherPayout = (t: TeacherFinancial) => {
    if (t.status === "Seed") {
      // Base salary plus extra trainee stipend based on student registrations
      return t.baseSalary;
    } else {
      // Find classes for this subject and sum paid fees
      const teacherClassBills = studentBills.filter(sb => sb.subject === t.subject && sb.status === "Paid");
      const classRevenues = teacherClassBills.reduce((sum, b) => sum + b.rate, 0);
      return Math.round((classRevenues * t.splitPercentage) / 100);
    }
  };

  const totalTeacherPayouts = teachers.reduce((sum, t) => sum + calculateTeacherPayout(t), 0);

  // Total Expenditures
  const totalExpenses = totalLedgerExpenses + totalTeacherPayouts;

  // Net Profit (صافي الربح)
  const netProfit = grossRevenue - totalExpenses;
  const netProfitMargin = grossRevenue > 0 ? Math.round((netProfit / grossRevenue) * 100) : 0;

  // Handling Student payment status toggle
  const togglePaymentStatus = (id: string) => {
    setStudentBills(prev => prev.map(bill => {
      if (bill.id === id) {
        const nextStatus = bill.status === "Paid" ? "Unpaid" : "Paid";
        return {
          ...bill,
          status: nextStatus,
          lastPaid: nextStatus === "Paid" ? new Date().toISOString().split('T')[0] : "---"
        };
      }
      return bill;
    }));
  };

  // Handling student subscription price update
  const updateStudentRate = (id: string, newRate: number) => {
    if (isNaN(newRate) || newRate < 0) return;
    setStudentBills(prev => prev.map(bill => {
      if (bill.id === id) {
        return { ...bill, rate: newRate };
      }
      return bill;
    }));
  };

  // Adding new Custom ledger transaction
  const handleAddLedgerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogName.trim() || !newLogAmount) return;

    const newLog: FinancialLog = {
      id: `f-${Date.now()}`,
      name: newLogName,
      amount: Number(newLogAmount),
      type: newLogType,
      category: newLogCategory,
      date: new Date().toISOString().split('T')[0]
    };

    setFinancialLogs([newLog, ...financialLogs]);
    setNewLogName("");
    setNewLogAmount("");
  };

  // Delete transaction
  const handleDeleteLedger = (id: string) => {
    setFinancialLogs(financialLogs.filter(item => item.id !== id));
  };

  // Grafting/Adding a new teacher
  const handleAddTeacherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeacherName.trim()) return;

    const newTeacher: TeacherFinancial = {
      id: `t-${Date.now()}`,
      name: newTeacherName,
      subject: newTeacherSubject,
      status: newTeacherStatus,
      baseSalary: newTeacherBaseSalary,
      splitPercentage: newTeacherSplit,
      assignedClassIds: []
    };

    setTeachers([...teachers, newTeacher]);
    setNewTeacherName("");
    setShowAddTeacher(false);
  };

  // Promoting teacher status
  const handleToggleTeacherStatus = (id: string) => {
    setTeachers(prev => prev.map(t => {
      if (t.id === id) {
        return {
          ...t,
          status: t.status === "Seed" ? "Sapling" : "Seed"
        };
      }
      return t;
    }));
  };

  // Update teacher split percentage directly
  const handleUpdateSplit = (id: string, pct: number) => {
    setTeachers(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, splitPercentage: pct };
      }
      return t;
    }));
  };

  // Dynamic filter for Student Bill list
  const filteredStudentBills = studentBills.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchStudent.toLowerCase()) || 
                          b.className.toLowerCase().includes(searchStudent.toLowerCase());
    const matchesPaid = filterPaidStatus === "all" ? true : b.status === filterPaidStatus;
    return matchesSearch && matchesPaid;
  });

  return (
    <div className="space-y-8 text-stone-100" dir="rtl">
      
      {/* Admin Panel Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-stone-950 p-3.5 rounded-2xl shadow-lg shadow-amber-500/15">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white tracking-tight">النظام المالي والمحاسبي الموحد • الجنينة </h2>
            <p className="text-xs text-stone-400 mt-1 font-semibold">بوابة حسابات السنتر، الإيرادات والتحصيل، نسب تقاسم أرباح المعلمين، والمصاريف التشغيلية الفعلية.</p>
          </div>
        </div>

        {onBackToApp && (
          <button
            onClick={onBackToApp}
            className="flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer shadow-md"
          >
            <ArrowRight size={16} className="text-amber-400" />
            <span>العودة إلى لوحة التدريس</span>
          </button>
        )}
      </div>

      {/* Dynamic Sub-tab Selector */}
      <div className="bg-stone-950/40 backdrop-blur-xl border border-white/5 p-1 rounded-2xl grid grid-cols-2 md:grid-cols-5 gap-1 shadow-lg">
        <button
          onClick={() => setActiveSubTab("overview")}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-bold text-xs transition cursor-pointer ${
            activeSubTab === "overview" 
              ? "bg-amber-500 text-stone-950 font-black shadow-lg shadow-amber-500/20" 
              : "text-stone-300 hover:bg-white/5"
          }`}
        >
          <BarChart3 size={15} />
          <span>الخلاصة المالية</span>
        </button>

        <button
          onClick={() => setActiveSubTab("billing")}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-bold text-xs transition cursor-pointer ${
            activeSubTab === "billing" 
              ? "bg-amber-500 text-stone-950 font-black shadow-lg shadow-amber-500/20" 
              : "text-stone-300 hover:bg-white/5"
          }`}
        >
          <Receipt size={15} />
          <span>تحصيل أوراق الطلاب ({studentBills.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab("payroll")}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-bold text-xs transition cursor-pointer ${
            activeSubTab === "payroll" 
              ? "bg-amber-500 text-stone-950 font-black shadow-lg shadow-amber-500/20" 
              : "text-stone-300 hover:bg-white/5"
          }`}
        >
          <Briefcase size={15} />
          <span>مستحقات المعلمين</span>
        </button>

        <button
          onClick={() => setActiveSubTab("ledger")}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-bold text-xs transition cursor-pointer ${
            activeSubTab === "ledger" 
              ? "bg-amber-500 text-stone-950 font-black shadow-lg shadow-amber-500/20" 
              : "text-stone-300 hover:bg-white/5"
          }`}
        >
          <FileSpreadsheet size={15} />
          <span>دفتر النثريات والمصاريف</span>
        </button>

        <button
          onClick={() => setActiveSubTab("projections")}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-bold text-xs transition cursor-pointer ${
            activeSubTab === "projections" 
              ? "bg-amber-500 text-stone-950 font-black shadow-lg shadow-amber-500/20" 
              : "text-stone-300 hover:bg-white/5"
          }`}
        >
          <Calculator size={15} />
          <span>محاكي دراسة الجدوى</span>
        </button>
      </div>

      {/* ======================= TAB 1: FINANCIAL OVERVIEW ======================= */}
      {activeSubTab === "overview" && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Main Accounts Ledger KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Total Collected Revenue */}
            <div className="bg-gradient-to-br from-[#1c1411] to-[#2b1f1a] border border-white/5 p-5 rounded-2xl relative overflow-hidden shadow-lg">
              <div className="absolute right-[-10px] top-[-10px] text-white/5">
                <Coins size={100} />
              </div>
              <span className="text-[10px] text-amber-400 font-bold tracking-widest block uppercase">إجمالي الإيرادات المحصلة 📥</span>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-3xl font-black font-mono text-white">{grossRevenue.toLocaleString()}</span>
                <span className="text-xs text-stone-400 font-bold">ج.م</span>
              </div>
              <div className="flex items-center gap-1.5 mt-3 text-[10px] text-stone-400">
                <span>اشتراكات أوراق: {totalStudentRevenues.toLocaleString()} ج.م</span>
                <span>•</span>
                <span>إيرادات نثرية: {totalLedgerIncomes.toLocaleString()} ج.م</span>
              </div>
            </div>

            {/* Teacher Shares Expenditures */}
            <div className="bg-gradient-to-br from-[#1c1411] to-[#252a1a] border border-white/5 p-5 rounded-2xl relative overflow-hidden shadow-lg">
              <div className="absolute right-[-10px] top-[-10px] text-white/5">
                <Users size={100} />
              </div>
              <span className="text-[10px] text-lime-400 font-bold tracking-widest block uppercase">رواتب ونسب المعلمين 🤝</span>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-3xl font-black font-mono text-white">{totalTeacherPayouts.toLocaleString()}</span>
                <span className="text-xs text-stone-400 font-bold">ج.م</span>
              </div>
              <div className="flex items-center gap-1.5 mt-3 text-[10px] text-stone-400">
                <span className="text-lime-400">تنمية بذور وشتلات التدريس بالمركز</span>
              </div>
            </div>

            {/* Operating Expenses */}
            <div className="bg-gradient-to-br from-[#1c1411] to-[#2d1b1b] border border-white/5 p-5 rounded-2xl relative overflow-hidden shadow-lg">
              <div className="absolute right-[-10px] top-[-10px] text-white/5">
                <TrendingDown size={100} />
              </div>
              <span className="text-[10px] text-rose-400 font-bold tracking-widest block uppercase">المصاريف التشغيلية الثابتة 💸</span>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-3xl font-black font-mono text-white">{totalLedgerExpenses.toLocaleString()}</span>
                <span className="text-xs text-stone-400 font-bold">ج.م</span>
              </div>
              <div className="flex items-center gap-1.5 mt-3 text-[10px] text-stone-400">
                <span>إيجار، كهرباء، مساعدين، ومطبوعات</span>
              </div>
            </div>

            {/* Net Profit Margin Card */}
            <div className={`border p-5 rounded-2xl relative overflow-hidden shadow-lg transition-all duration-300 ${
              netProfit >= 0 
                ? "bg-gradient-to-br from-[#1c1411] to-[#162b21] border-emerald-500/10" 
                : "bg-gradient-to-br from-[#1c1411] to-[#3a1d1d] border-rose-500/10"
            }`}>
              <div className="absolute right-[-10px] top-[-10px] text-white/5">
                <TrendingUp size={100} />
              </div>
              <span className="text-[10px] text-emerald-400 font-bold tracking-widest block uppercase">صافي أرباح السنتر (الجنينة) 🌲</span>
              <div className="flex items-baseline gap-1 mt-2">
                <span className={`text-3xl font-black font-mono ${netProfit >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                  {netProfit.toLocaleString()}
                </span>
                <span className="text-xs text-stone-400 font-bold">ج.م</span>
              </div>
              <div className="flex justify-between items-center mt-3 text-[10px]">
                <span className="text-stone-400">هامش الربح التشغيلي:</span>
                <span className={`font-mono font-bold px-1.5 py-0.5 rounded ${netProfit >= 0 ? "bg-emerald-500/25 text-emerald-300" : "bg-rose-500/25 text-rose-300"}`}>
                  {netProfitMargin}%
                </span>
              </div>
            </div>

          </div>

          {/* Interactive Core charts & Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Break-even Progress dial */}
            <div className="glass-panel p-6 rounded-3xl flex flex-col justify-between relative overflow-hidden space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Calculator size={18} className="text-amber-500" />
                <span>رصد نقطة التعادل للتشغيل الشهرى (Breakeven)</span>
              </h3>
              
              <div className="py-4 flex flex-col items-center justify-center space-y-2">
                {/* Visual Circle Meter */}
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    {/* Background Circle */}
                    <circle cx="50" cy="50" r="40" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="8" fill="transparent" />
                    {/* Active Progress Circle */}
                    <circle 
                      cx="50" 
                      cy="50" 
                      r="40" 
                      stroke="#f59e0b" 
                      strokeWidth="8" 
                      fill="transparent" 
                      strokeDasharray="251.2" 
                      strokeDashoffset={251.2 - (251.2 * Math.min(grossRevenue, totalExpenses)) / (totalExpenses || 1)}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="block text-xl font-mono font-black text-white">
                      {totalExpenses > 0 ? Math.round((grossRevenue / totalExpenses) * 100) : 100}%
                    </span>
                    <span className="text-[9px] text-stone-400 font-bold block">معدل التغطية</span>
                  </div>
                </div>

                <p className="text-xs text-stone-300 text-center leading-relaxed font-medium">
                  {grossRevenue >= totalExpenses ? (
                    <span className="text-emerald-400 font-bold">✨ السنتر يغطى كامل مصاريفه ويحقق أرباحاً جيدة!</span>
                  ) : (
                    <span className="text-amber-400 font-bold">⚠️ تحتاج الجنينة لتحصيل { (totalExpenses - grossRevenue).toLocaleString() } ج.م إضافية لتغطية العجز المالي.</span>
                  )}
                </p>
              </div>

              <div className="border-t border-white/5 pt-4 text-xs space-y-2 font-medium">
                <div className="flex justify-between">
                  <span className="text-stone-400">مصاريف التشغيل المطلوبة:</span>
                  <span className="font-mono text-stone-200">{totalExpenses.toLocaleString()} ج.م</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">الإيراد الحالي الفعلي:</span>
                  <span className="font-mono text-amber-400">{grossRevenue.toLocaleString()} ج.م</span>
                </div>
              </div>
            </div>

            {/* Income vs Expenses Structure Breakdown */}
            <div className="glass-panel p-6 rounded-3xl lg:col-span-2 flex flex-col justify-between space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Activity size={18} className="text-amber-500" />
                  <span>تفاصيل تدفق السيولة النقدية والمصاريف</span>
                </h3>
                <span className="text-[10px] bg-white/5 text-amber-300 px-2.5 py-0.5 rounded-full border border-white/10 font-bold">التقرير اللحظي</span>
              </div>

              {/* Bar structure chart representation */}
              <div className="space-y-4 py-2">
                
                {/* Bar 1: Student Subscription Revenue */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-stone-300">متحصلات اشتراكات الطلاب الفعالة (أوراق الجنينة)</span>
                    <span className="font-mono text-emerald-400">{totalStudentRevenues.toLocaleString()} ج.م ({grossRevenue > 0 ? Math.round((totalStudentRevenues / grossRevenue) * 100) : 0}%)</span>
                  </div>
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${grossRevenue > 0 ? (totalStudentRevenues / grossRevenue) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>

                {/* Bar 2: Teacher Salaries Split */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-stone-300">مستحقات المعلمين ونسب المدرسين الشركاء</span>
                    <span className="font-mono text-amber-400">{totalTeacherPayouts.toLocaleString()} ج.م ({totalExpenses > 0 ? Math.round((totalTeacherPayouts / totalExpenses) * 100) : 0}%)</span>
                  </div>
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-amber-500 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${totalExpenses > 0 ? (totalTeacherPayouts / totalExpenses) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>

                {/* Bar 3: Center Rent and utilities */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-stone-300">المصاريف النثرية والإيجارات الثابتة</span>
                    <span className="font-mono text-rose-400">{totalLedgerExpenses.toLocaleString()} ج.م ({totalExpenses > 0 ? Math.round((totalLedgerExpenses / totalExpenses) * 100) : 0}%)</span>
                  </div>
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-rose-500 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${totalExpenses > 0 ? (totalLedgerExpenses / totalExpenses) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>

              </div>

              {/* Expert analysis warning system */}
              <div className="bg-white/5 border border-white/5 p-4 rounded-2xl flex items-start gap-3">
                <AlertTriangle size={18} className="text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <strong className="text-stone-100 block">نصيحة الإرشاد والرقابة المالية الذكية:</strong>
                  <p className="text-stone-400 leading-relaxed">
                    {netProfitMargin > 30 ? (
                      <span>المؤشرات المالية ممتازة جداً وهامش الربح ({netProfitMargin}%) في النطاق الآمن. نوصي باستثمار جزء من الأرباح لشراء أجهزة لوحية تفاعلية للسنتر لترقية الجنينة.</span>
                    ) : netProfitMargin > 0 ? (
                      <span>الهامش المالي منخفض قليلاً ({netProfitMargin}%). حاول زيادة عدد الطلاب (الأوراق) المرتوية في الحصص لتقليل عبء إيجار المقر الثابت.</span>
                    ) : (
                      <span className="text-rose-300 font-bold">تنبيه بالخسارة: المصاريف التشغيلية ومستحقات الشركاء تفوق إيرادات السنتر الحالية. يرجى مراجعة وتفعيل اشتراكات الطلاب المتأخرين فوراً وتعديل نسبة المعلمين.</span>
                    )}
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Quick Platform distribution overview */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Trees size={18} className="text-amber-500" />
              <span>مستويات نمو البستنة التعليمية الحالية</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <span className="text-[10px] text-stone-400 block font-bold">الأوراق (الطلاب الفعالين)</span>
                <span className="text-2xl font-black font-mono text-white block mt-1">{studentBills.length} ورقة</span>
                <p className="text-[9px] text-stone-400 mt-1">مسجلين بالمنظومة للحصص</p>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <span className="text-[10px] text-stone-400 block font-bold">معدل التحصيل المالي</span>
                <span className="text-2xl font-black font-mono text-amber-400 block mt-1">
                  {studentBills.length > 0 ? Math.round((studentBills.filter(b => b.status === "Paid").length / studentBills.length) * 100) : 0}%
                </span>
                <p className="text-[9px] text-stone-400 mt-1">نسبة أوراق الشجر المسددة</p>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <span className="text-[10px] text-stone-400 block font-bold">المعلمين بالتربة</span>
                <span className="text-2xl font-black font-mono text-emerald-400 block mt-1">{teachers.length} مدرسين</span>
                <p className="text-[9px] text-stone-400 mt-1">بذور {teachers.filter(t => t.status === "Seed").length} • شتلات {teachers.filter(t => t.status === "Sapling").length}</p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ======================= TAB 2: STUDENT BILLING & FEES ======================= */}
      {activeSubTab === "billing" && (
        <div className="space-y-6 animate-fade-in">
          
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-white text-base">دفتر اشتراكات وتحصيل أوراق الطلاب (الطلاب)</h3>
                <p className="text-xs text-stone-400 mt-1">إدارة الاشتراكات الشهرية للطلاب، تعديل تسعيرة الحصة/الشهر، تسجيل سداد الفواتير وطباعة المستندات.</p>
              </div>
              
              {/* Filter controls */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-stone-400 font-bold">تصفية حسب:</span>
                <button
                  onClick={() => setFilterPaidStatus("all")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer border ${
                    filterPaidStatus === "all" ? "bg-amber-500 border-amber-400 text-stone-950" : "bg-white/5 border-white/5 text-stone-300"
                  }`}
                >
                  الكل ({studentBills.length})
                </button>
                <button
                  onClick={() => setFilterPaidStatus("Paid")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer border ${
                    filterPaidStatus === "Paid" ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-300" : "bg-white/5 border-white/5 text-stone-300"
                  }`}
                >
                  مرتوي (مسدد) ({studentBills.filter(b => b.status === "Paid").length})
                </button>
                <button
                  onClick={() => setFilterPaidStatus("Unpaid")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer border ${
                    filterPaidStatus === "Unpaid" ? "bg-rose-500/20 border-rose-500/30 text-rose-300" : "bg-white/5 border-white/5 text-stone-300"
                  }`}
                >
                  عطشـان (متأخر) ({studentBills.filter(b => b.status === "Unpaid").length})
                </button>
              </div>
            </div>

            {/* Search Input and bulk statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="md:col-span-2 relative">
                <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-stone-400">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  placeholder="ابحث عن اسم طالب أو اسم المجموعة..."
                  value={searchStudent}
                  onChange={(e) => setSearchStudent(e.target.value)}
                  className="w-full text-xs glass-input rounded-xl pr-10 pl-4 py-2.5"
                />
              </div>

              <div className="bg-white/5 border border-white/5 px-4 py-2.5 rounded-xl flex items-center justify-between text-xs">
                <span className="text-stone-400 font-bold">إجمالي المحصل في هذه القائمة:</span>
                <strong className="text-emerald-400 font-mono text-sm">
                  {filteredStudentBills.filter(b => b.status === "Paid").reduce((sum, b) => sum + b.rate, 0).toLocaleString()} ج.م
                </strong>
              </div>
            </div>

            {/* Responsive Billing Table */}
            <div className="overflow-x-auto pt-4">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-white/5 text-xs font-bold text-stone-300 border-b border-white/5">
                    <th className="p-4">اسم ورقة الشجر (الطالب) / المجموعة التعليمية</th>
                    <th className="p-4">المادة</th>
                    <th className="p-4">قيمة الاشتراك الشهري (ج.م)</th>
                    <th className="p-4">حالة الارتواء والتحصيل</th>
                    <th className="p-4">تاريخ السداد</th>
                    <th className="p-4 text-center">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs">
                  {filteredStudentBills.length > 0 ? (
                    filteredStudentBills.map((bill) => (
                      <tr key={bill.id} className="hover:bg-white/5 transition">
                        <td className="p-4 font-semibold">
                          <span className="text-white block font-bold text-sm">{bill.name}</span>
                          <span className="text-[10px] text-stone-400 mt-1 block">{bill.className}</span>
                        </td>
                        <td className="p-4 font-medium text-stone-300">
                          {bill.subject}
                        </td>
                        <td className="p-4 font-mono">
                          <div className="flex items-center gap-1">
                            <input
                              type="number"
                              value={bill.rate}
                              onChange={(e) => updateStudentRate(bill.id, parseInt(e.target.value))}
                              className="w-16 text-center text-xs bg-black/40 border border-white/10 focus:border-amber-500 focus:outline-none rounded px-1.5 py-1 text-white font-mono"
                            />
                            <span>ج.م</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => togglePaymentStatus(bill.id)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold transition border cursor-pointer ${
                              bill.status === "Paid"
                                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300"
                                : "bg-rose-500/10 border-rose-500/20 text-rose-300"
                            }`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${bill.status === "Paid" ? "bg-emerald-400" : "bg-rose-400 animate-pulse"}`}></span>
                            {bill.status === "Paid" ? "مرتوي (مسدد)" : "عطشان (اضغط للتسديد)"}
                          </button>
                        </td>
                        <td className="p-4 font-mono text-stone-400">
                          {bill.lastPaid}
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => setSelectedInvoice(bill)}
                            className="bg-white/5 hover:bg-amber-500 hover:text-stone-950 border border-white/10 px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition flex items-center gap-1.5 justify-center mx-auto cursor-pointer"
                          >
                            <FileText size={12} />
                            <span>عرض الفاتورة</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-stone-500 font-bold">
                        لا توجد أوراق طلاب تطابق خيارات البحث الحالية.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* ======================= TAB 3: TEACHER PROFIT-SHARE & PAYROLL ======================= */}
      {activeSubTab === "payroll" && (
        <div className="space-y-6 animate-fade-in">
          
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
              <div>
                <h3 className="font-bold text-white text-base">منظومة حسابات ومستحقات الشركاء (المعلمين)</h3>
                <p className="text-xs text-stone-400 mt-1">احتساب رواتب المعلمين تلقائياً حسب نوعهم (بذرة متدرب براتب أساسي، أو شتلة شريك بحصة من الإيراد الفعلي لمجموعاته).</p>
              </div>

              <button
                onClick={() => setShowAddTeacher(!showAddTeacher)}
                className="flex items-center gap-1.5 self-start sm:self-center bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-stone-950 px-4 py-2 rounded-xl text-xs font-bold transition shadow-md cursor-pointer"
              >
                <PlusCircle size={14} />
                <span>غرس معلم (بذرة جديدة)</span>
              </button>
            </div>

            {/* Quick Add Teacher Form */}
            {showAddTeacher && (
              <form onSubmit={handleAddTeacherSubmit} className="p-5 bg-white/5 border border-white/5 rounded-2xl space-y-4">
                <h4 className="text-xs font-bold text-amber-400 flex items-center gap-1">
                  <Sprout size={14} />
                  <span>بيانات إدخال المعلم الجديد بالتربة التعليمية</span>
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-stone-400 font-bold">اسم المعلم الشريك</label>
                    <input
                      type="text"
                      placeholder="مثال: أ. يوسف هشام"
                      value={newTeacherName}
                      onChange={(e) => setNewTeacherName(e.target.value)}
                      className="w-full text-xs glass-input rounded-xl px-3.5 py-2"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-stone-400 font-bold">المادة العلمية</label>
                    <select
                      value={newTeacherSubject}
                      onChange={(e) => setNewTeacherSubject(e.target.value)}
                      className="w-full text-xs glass-input rounded-xl px-3.5 py-2 text-stone-300"
                    >
                      <option value="كيمياء">كيمياء</option>
                      <option value="رياضيات">رياضيات</option>
                      <option value="فيزياء">فيزياء</option>
                      <option value="أحياء">أحياء</option>
                      <option value="لغة عربية">لغة عربية</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-stone-400 font-bold">الحالة بالسنتر</label>
                    <select
                      value={newTeacherStatus}
                      onChange={(e) => setNewTeacherStatus(e.target.value as "Seed" | "Sapling")}
                      className="w-full text-xs glass-input rounded-xl px-3.5 py-2 text-stone-300"
                    >
                      <option value="Seed">بذرة (متدرب - راتب أساسي)</option>
                      <option value="Sapling">شتلة (نشط - تقاسم أرباح)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    {newTeacherStatus === "Seed" ? (
                      <>
                        <label className="text-[10px] text-stone-400 font-bold">الراتب الأساسي الثابت (ج.م)</label>
                        <input
                          type="number"
                          value={newTeacherBaseSalary}
                          onChange={(e) => setNewTeacherBaseSalary(parseInt(e.target.value))}
                          className="w-full text-xs glass-input rounded-xl px-3.5 py-2 text-white font-mono"
                        />
                      </>
                    ) : (
                      <>
                        <label className="text-[10px] text-stone-400 font-bold">نسبة المعلم من الإيراد (%)</label>
                        <input
                          type="number"
                          value={newTeacherSplit}
                          onChange={(e) => setNewTeacherSplit(parseInt(e.target.value))}
                          className="w-full text-xs glass-input rounded-xl px-3.5 py-2 text-white font-mono"
                          min="1"
                          max="100"
                        />
                      </>
                    )}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddTeacher(false)}
                    className="text-xs font-semibold text-stone-400 hover:text-white px-3 py-2 rounded-lg cursor-pointer"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-stone-950 text-xs font-bold px-4 py-2 rounded-xl transition shadow-md cursor-pointer"
                  >
                    تأكيد إدراج المعلم
                  </button>
                </div>
              </form>
            )}

            {/* Teacher List Table with dynamic splits and payslip view */}
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-white/5 text-xs font-bold text-stone-300 border-b border-white/5">
                    <th className="p-4">اسم المعلم / المادة العلمية</th>
                    <th className="p-4">تصنيف رعاية السنتر</th>
                    <th className="p-4">قاعدة الحساب المالي</th>
                    <th className="p-4">التحصيل الكلي للمادة</th>
                    <th className="p-4">مستحقات المعلم الحالية (ج.م)</th>
                    <th className="p-4 text-center">تعديل النسبة / قسيمة الراتب</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs">
                  {teachers.map((t) => {
                    const payout = calculateTeacherPayout(t);
                    // Filter paid bills for this teacher's subject
                    const teacherClassBills = studentBills.filter(sb => sb.subject === t.subject && sb.status === "Paid");
                    const totalSubjectIncome = teacherClassBills.reduce((sum, b) => sum + b.rate, 0);

                    return (
                      <tr key={t.id} className="hover:bg-white/5 transition">
                        <td className="p-4">
                          <span className="font-bold text-white text-sm block">{t.name}</span>
                          <span className="text-[10px] text-stone-400">تخصص المادة: {t.subject}</span>
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => handleToggleTeacherStatus(t.id)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border transition cursor-pointer ${
                              t.status === "Seed"
                                ? "bg-amber-500/10 border-amber-500/20 text-amber-300"
                                : "bg-emerald-500/10 border-emerald-500/20 text-emerald-300"
                            }`}
                            title="اضغط لتغيير الحالة المالية"
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${t.status === "Seed" ? "bg-amber-400" : "bg-emerald-400"}`}></span>
                            {t.status === "Seed" ? "بذرة (متدرب • أساسي)" : "شتلة (شريك • نسبة)"}
                          </button>
                        </td>
                        <td className="p-4">
                          {t.status === "Seed" ? (
                            <span className="text-stone-300 font-mono">أساسي ثابت: {t.baseSalary} ج.م</span>
                          ) : (
                            <div className="flex items-center gap-2">
                              <span className="text-stone-300 font-mono">حصة: {t.splitPercentage}%</span>
                              <input
                                type="range"
                                min="20"
                                max="90"
                                step="5"
                                value={t.splitPercentage}
                                onChange={(e) => handleUpdateSplit(t.id, parseInt(e.target.value))}
                                className="w-16 accent-amber-500 cursor-pointer"
                              />
                            </div>
                          )}
                        </td>
                        <td className="p-4 font-mono font-bold text-stone-300">
                          {totalSubjectIncome.toLocaleString()} ج.م
                        </td>
                        <td className="p-4">
                          <span className="text-base font-black font-mono text-amber-400">{payout.toLocaleString()}</span>
                          <span className="text-[10px] text-stone-400 mr-1">ج.م</span>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => setSelectedTeacherPayslip(t)}
                            className="bg-white/5 hover:bg-lime-500 hover:text-stone-950 border border-white/10 px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 justify-center mx-auto cursor-pointer"
                          >
                            <Receipt size={13} />
                            <span>مفردات المرتب 🧾</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* ======================= TAB 4: MISCELLANEOUS EXPENSES LEDGER ======================= */}
      {activeSubTab === "ledger" && (
        <div className="space-y-6 animate-fade-in">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Input Form Column */}
            <div className="glass-panel p-6 rounded-3xl space-y-4">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <PlusCircle size={18} className="text-amber-500" />
                <span>تسجيل قيد مالي جديد (مصروف/إيراد)</span>
              </h3>
              <p className="text-xs text-stone-400 leading-normal">
                تسجيل قيود المصاريف النثرية للمركز من إيجارات، فواتير تشغيل، مطبوعات، ويوميات المساعدين، أو أرباح إضافية كالملخصات ومبيعات الكافتيريا.
              </p>

              <form onSubmit={handleAddLedgerSubmit} className="space-y-3.5 pt-2">
                <div className="space-y-1">
                  <label className="text-[10px] text-stone-400 font-bold block">نوع القيد</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setNewLogType("expense")}
                      className={`py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${
                        newLogType === "expense" 
                          ? "bg-rose-500/20 border-rose-500/30 text-rose-300 font-black" 
                          : "bg-white/5 border-white/5 text-stone-400"
                      }`}
                    >
                      مصروفات تشغيل (-)
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewLogType("income")}
                      className={`py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${
                        newLogType === "income" 
                          ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-300 font-black" 
                          : "bg-white/5 border-white/5 text-stone-400"
                      }`}
                    >
                      إيراد خارجي (+)
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-stone-400 font-bold block">البيان / الوصف</label>
                  <input
                    type="text"
                    placeholder="مثال: فاتورة صيانة تكييفات السنتر"
                    value={newLogName}
                    onChange={(e) => setNewLogName(e.target.value)}
                    className="w-full text-xs glass-input rounded-xl px-3.5 py-2.5"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] text-stone-400 font-bold block">المبلغ المالي (ج.م)</label>
                    <input
                      type="number"
                      placeholder="500"
                      value={newLogAmount}
                      onChange={(e) => setNewLogAmount(e.target.value === "" ? "" : Number(e.target.value))}
                      className="w-full text-xs glass-input rounded-xl px-3.5 py-2.5 text-white font-mono"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-stone-400 font-bold block">التصنيف المحاسبي</label>
                    <select
                      value={newLogCategory}
                      onChange={(e) => setNewLogCategory(e.target.value as FinancialLog["category"])}
                      className="w-full text-xs glass-input rounded-xl px-3 py-2.5 text-stone-300"
                    >
                      <option value="Rent">إيجار مقر</option>
                      <option value="Utilities">فواتير ومرافق</option>
                      <option value="Assistants">أجور مساعدين</option>
                      <option value="Printing">مطبوعات ورقية</option>
                      <option value="OtherIncome">إيرادات إضافية</option>
                      <option value="Miscellaneous">أخرى / متنوع</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-stone-950 py-2.5 rounded-xl font-bold text-xs shadow-md mt-2 cursor-pointer"
                >
                  إدراج وقيد المعاملة بالدفتر 📥
                </button>
              </form>
            </div>

            {/* Ledger List Column */}
            <div className="glass-panel p-6 rounded-3xl lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-white text-base">سجل النثريات والمعاملات النقدية التاريخي</h3>
                <span className="text-xs font-mono font-bold text-stone-400">إجمالي البنود: {financialLogs.length}</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse">
                  <thead>
                    <tr className="bg-white/5 text-xs font-bold text-stone-300 border-b border-white/5">
                      <th className="p-3">البيان / المعاملة</th>
                      <th className="p-3">التصنيف</th>
                      <th className="p-3">التاريخ</th>
                      <th className="p-3">القيمة</th>
                      <th className="p-3 text-center">حذف</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-xs">
                    {financialLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-white/5 transition">
                        <td className="p-3 font-semibold text-white">
                          {log.name}
                        </td>
                        <td className="p-3">
                          <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded font-bold border border-white/5 text-stone-400">
                            {log.category === "Rent" ? "🏠 إيجار مقر" :
                             log.category === "Utilities" ? "⚡ فواتير كهرباء/مياه" :
                             log.category === "Assistants" ? "🧑‍🏫 طاقم مساعدين" :
                             log.category === "Printing" ? "📚 ملازم ورقية" :
                             log.category === "OtherIncome" ? "📈 إيراد إضافي" : "⚙️ متنوع"}
                          </span>
                        </td>
                        <td className="p-3 font-mono text-stone-400">
                          {log.date}
                        </td>
                        <td className={`p-3 font-mono font-bold ${log.type === "income" ? "text-emerald-400" : "text-rose-400"}`}>
                          {log.type === "income" ? "+" : "-"}{log.amount.toLocaleString()} ج.م
                        </td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => handleDeleteLedger(log.id)}
                            className="text-stone-500 hover:text-rose-400 p-1.5 rounded transition cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ======================= TAB 5: FINANCIAL PROJECTIONS SIMULATOR ======================= */}
      {activeSubTab === "projections" && (
        <div className="space-y-6 animate-fade-in">
          
          <div className="glass-panel p-6 rounded-3xl space-y-6">
            <div>
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Calculator size={18} className="text-amber-500" />
                <span>محاكي الجدوى والتخطيط المالي وتوقع الأرباح (Projections Simulator)</span>
              </h3>
              <p className="text-xs text-stone-400 mt-1">حرك الرافعات (المؤشرات) لتتوقع العائدات الشهرية للسنتر وتحدد استراتيجية تسعير الحصص والاشتراكات بشكل واقعي ودقيق.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Sliders Control Column */}
              <div className="space-y-5 bg-white/5 p-5 rounded-2xl border border-white/5">
                <h4 className="text-xs font-bold text-amber-400 border-b border-white/5 pb-2">عوامل المدخلات والمتغيرات المالية</h4>
                
                {/* Variable 1: Number of Students */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-stone-300">إجمالي الأوراق (الطلاب):</span>
                    <span className="font-mono text-amber-400">{projStudents} طالب</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="1000"
                    step="10"
                    value={projStudents}
                    onChange={(e) => setProjStudents(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-stone-500">
                    <span>20 طالب</span>
                    <span>1,000 طالب</span>
                  </div>
                </div>

                {/* Variable 2: Price per student session */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-stone-300">سعر الحصة للورقة الواحدة:</span>
                    <span className="font-mono text-amber-400">{projPricePerSession} ج.م</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="250"
                    step="5"
                    value={projPricePerSession}
                    onChange={(e) => setProjPricePerSession(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-stone-500">
                    <span>30 ج.م</span>
                    <span>250 ج.م</span>
                  </div>
                </div>

                {/* Variable 3: Weekly/Monthly session count */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-stone-300">عدد الحصص شهرياً:</span>
                    <span className="font-mono text-amber-400">{projSessionsPerMonth} حصص</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="16"
                    step="1"
                    value={projSessionsPerMonth}
                    onChange={(e) => setProjSessionsPerMonth(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-stone-500">
                    <span>4 حصص (حصة/أسبوع)</span>
                    <span>16 حصة</span>
                  </div>
                </div>

                {/* Variable 4: Teacher profit split percentage */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-stone-300">حصة المدرس الشتلة من الحصة (%):</span>
                    <span className="font-mono text-amber-400">{projTeacherCut}%</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="90"
                    step="5"
                    value={projTeacherCut}
                    onChange={(e) => setProjTeacherCut(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-stone-500">
                    <span>20% للشتلة</span>
                    <span>90% للشتلة</span>
                  </div>
                </div>

                {/* Variable 5: Constant rent cost */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-stone-300">إيجار مقر السنتر (شجرة):</span>
                    <span className="font-mono text-amber-400">{projRentCost.toLocaleString()} ج.م</span>
                  </div>
                  <input
                    type="range"
                    min="2000"
                    max="30000"
                    step="500"
                    value={projRentCost}
                    onChange={(e) => setProjRentCost(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-stone-500">
                    <span>2,000 ج.م</span>
                    <span>30,000 ج.م</span>
                  </div>
                </div>

                {/* Variable 6: Assistant costs */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-stone-300">أجور طاقم المساعدين شهرياً:</span>
                    <span className="font-mono text-amber-400">{projAssistantsCost.toLocaleString()} ج.م</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="15000"
                    step="500"
                    value={projAssistantsCost}
                    onChange={(e) => setProjAssistantsCost(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-stone-500">
                    <span>1,000 ج.م</span>
                    <span>15,000 ج.م</span>
                  </div>
                </div>

              </div>

              {/* Simulated Outputs & Advice Column */}
              <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
                
                {/* Math Calculations Table Box */}
                <div className="bg-white/5 border border-white/5 p-6 rounded-2xl space-y-6">
                  <h4 className="text-xs font-bold text-emerald-400 border-b border-white/5 pb-2">مخرجات الحساب التقديري والموازنة المتوقعة</h4>

                  {/* Math calculation lines */}
                  {(() => {
                    const simRevenues = projStudents * projPricePerSession * projSessionsPerMonth;
                    const simTeacherPay = Math.round((simRevenues * projTeacherCut) / 100);
                    const simTotalOpCost = projRentCost + projAssistantsCost;
                    const simProfit = simRevenues - (simTeacherPay + simTotalOpCost);
                    const simProfitMargin = simRevenues > 0 ? Math.round((simProfit / simRevenues) * 100) : 0;
                    
                    // Breakeven students = Operating Costs / (Price per session * Monthly Sessions * (1 - Teacher Cut %))
                    const revenuePerStudent = projPricePerSession * projSessionsPerMonth;
                    const netIncomePerStudent = revenuePerStudent * (1 - projTeacherCut / 100);
                    const breakevenStudents = netIncomePerStudent > 0 ? Math.ceil(simTotalOpCost / netIncomePerStudent) : 0;

                    return (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="p-3 bg-white/5 rounded-xl text-center">
                            <span className="text-[10px] text-stone-400 block font-semibold">إجمالي إيراد السنتر</span>
                            <span className="text-xl font-black font-mono text-white block mt-1">{simRevenues.toLocaleString()}</span>
                            <span className="text-[9px] text-stone-500">ج.م شهرياً</span>
                          </div>
                          
                          <div className="p-3 bg-white/5 rounded-xl text-center">
                            <span className="text-[10px] text-stone-400 block font-semibold">حصة المدرس الشريك</span>
                            <span className="text-xl font-black font-mono text-amber-400 block mt-1">{simTeacherPay.toLocaleString()}</span>
                            <span className="text-[9px] text-stone-500">ج.م شهرياً</span>
                          </div>

                          <div className="p-3 bg-white/5 rounded-xl text-center">
                            <span className="text-[10px] text-stone-400 block font-semibold">المصاريف الثابتة</span>
                            <span className="text-xl font-black font-mono text-rose-400 block mt-1">{simTotalOpCost.toLocaleString()}</span>
                            <span className="text-[9px] text-stone-500">ج.م شهرياً</span>
                          </div>

                          <div className={`p-3 rounded-xl text-center ${simProfit >= 0 ? "bg-emerald-500/10" : "bg-rose-500/10"}`}>
                            <span className="text-[10px] text-stone-400 block font-semibold">صافي أرباح الإدارة</span>
                            <span className={`text-xl font-black font-mono block mt-1 ${simProfit >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                              {simProfit.toLocaleString()}
                            </span>
                            <span className="text-[9px] text-stone-500">{simProfitMargin}% هامش ربح</span>
                          </div>
                        </div>

                        {/* Breakeven calculation display */}
                        <div className="bg-[#1c1411] border border-white/5 p-4 rounded-xl flex items-center justify-between">
                          <div className="space-y-1">
                            <span className="text-xs font-bold text-stone-200 block">الحد الأدنى لعدد الطلاب (نقطة التعادل)</span>
                            <p className="text-[10px] text-stone-400">كم عدد الأوراق المطلوبة في الجنينة لتغطية الإيجار والمساعدين؟</p>
                          </div>
                          <div className="text-right">
                            <span className="text-2xl font-black font-mono text-amber-400">{breakevenStudents}</span>
                            <span className="text-xs text-stone-400 font-bold mr-1">طالب</span>
                          </div>
                        </div>

                        {/* Recommendation Advice Block */}
                        <div className="bg-amber-500/5 border border-amber-500/20 p-4 rounded-xl space-y-1.5">
                          <strong className="text-xs font-black text-amber-300 block">💡 توصية التسعير وهيكل العوائد:</strong>
                          <p className="text-[11px] text-stone-300 leading-relaxed font-medium">
                            {simProfit < 0 ? (
                              <span>⚠️ السنتر يقع تحت خطر الخسارة! نوصي بزيادة سعر الحصة بنسبة {Math.round((Math.abs(simProfit) / (simRevenues || 1)) * projPricePerSession)} ج.م، أو خفض نسبة المدرس الشريك إلى {Math.max(40, projTeacherCut - 10)}% لتحقيق توازن مالي.</span>
                            ) : simProfitMargin < 15 ? (
                              <span>الهامش المالي المحقق ضئيل جداً ({simProfitMargin}%). نقترح السعي لزيادة عدد الأوراق المسجلة عن طريق غرس بذور مدرسين جدد (بمعدل راتب أساسي) لتقليص الأثر النسبي للتقاسم.</span>
                            ) : (
                              <span className="text-emerald-300">✨ هيكل التسعير ممتاز ومتزن للغاية! يحقق السنتر عائدات قدرها {simProfit.toLocaleString()} ج.م بهامش ربح {simProfitMargin}% وهو ما يفيض لتطوير المركز وسد احتياجات الأوراق.</span>
                            )}
                          </p>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                <div className="text-[10px] text-stone-500 leading-normal bg-white/5 p-3.5 rounded-xl border border-white/5 font-semibold">
                  📌 تستخدم هذه الحسابات الرياضية مبدأ محاسبة التكاليف المباشرة والغير مباشرة (Direct & Indirect Costing) المعتمد في السناتر التعليمية الكبرى للتأكد من ربحية المجموعات وتدريب المدرسين قبل بدء الحصص.
                </div>

              </div>

            </div>
          </div>

        </div>
      )}

      {/* ======================= BILLING PRINT INVOICE MODAL ======================= */}
      {selectedInvoice && (
        <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-md z-100 flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl relative animate-fade-in" dir="rtl">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-5 flex justify-between items-center text-stone-950">
              <div className="flex items-center gap-2">
                <Receipt size={22} className="animate-pulse" />
                <span className="font-black text-base text-stone-950">فاتورة سداد رسوم ورقة الجنينة الأكاديمية</span>
              </div>
              <button 
                onClick={() => setSelectedInvoice(null)}
                className="hover:bg-stone-950/20 p-1.5 rounded-lg transition cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Invoice Printable Body */}
            <div className="p-6 space-y-6 text-stone-100" id="printable-invoice">
              
              {/* Header inside */}
              <div className="flex justify-between items-start border-b border-white/5 pb-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-black text-amber-400">منظومة الجنينة التعليمية الذكية</h3>
                  <p className="text-[10px] text-stone-400">إدارة السناتر، المجموعات، ورعاية الأوراق</p>
                </div>
                <div className="text-left font-mono text-[10px] text-stone-400 space-y-0.5">
                  <div>الرقم المسلسل: #INV-{selectedInvoice.id.slice(0, 6).toUpperCase()}</div>
                  <div>التاريخ: {new Date().toLocaleDateString("ar-EG")}</div>
                </div>
              </div>

              {/* Student info */}
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-2">
                <h4 className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">بيانات الطالب المسدد:</h4>
                <div className="grid grid-cols-2 gap-y-1.5 text-xs font-semibold">
                  <div><span className="text-stone-400">اسم الطالب:</span> <span className="text-white font-black">{selectedInvoice.name}</span></div>
                  <div><span className="text-stone-400">المجموعة:</span> <span className="text-white">{selectedInvoice.className}</span></div>
                  <div><span className="text-stone-400">المادة العلمية:</span> <span className="text-amber-400 font-bold">{selectedInvoice.subject}</span></div>
                  <div><span className="text-stone-400">معرف الفاتورة:</span> <span className="text-stone-300 font-mono">{selectedInvoice.id}</span></div>
                </div>
              </div>

              {/* Bill Details */}
              <div className="space-y-3">
                <h4 className="text-[10px] text-stone-400 font-bold uppercase">تفاصيل الاشتراك والمستحق المالي:</h4>
                <div className="border border-white/5 rounded-2xl overflow-hidden text-xs">
                  <div className="bg-white/5 p-3 flex justify-between font-bold text-stone-300">
                    <span>البند</span>
                    <span>القيمة المسددة</span>
                  </div>
                  <div className="p-4 flex justify-between border-t border-white/5">
                    <div className="space-y-1">
                      <span className="text-white font-bold block">اشتراك رعاية الحصص لشهر يوليو 2026</span>
                      <span className="text-[10px] text-stone-400">ري معرفي مستمر واختبارات دورية تفاعلية</span>
                    </div>
                    <span className="font-mono text-base font-bold text-amber-400">{selectedInvoice.rate.toLocaleString()} ج.م</span>
                  </div>
                </div>
              </div>

              {/* Grand Total */}
              <div className="border-t border-dashed border-white/10 pt-4 flex justify-between items-baseline">
                <span className="text-xs text-stone-300 font-bold">المبلغ الإجمالي المدفوع:</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black font-mono text-emerald-400">{selectedInvoice.rate.toLocaleString()}</span>
                  <span className="text-xs text-stone-300 font-bold">جنيه مصري</span>
                </div>
              </div>

              {/* Stamp vector */}
              <div className="flex justify-between items-center pt-2">
                <div className="text-[10px] text-stone-500">
                  * تم إخراج هذه الفاتورة محاسبياً وحفظها ببيانات السنتر.
                </div>
                
                {/* Visual Stamp */}
                <div className="border-2 border-emerald-500/40 text-emerald-400 text-[10px] font-black uppercase tracking-wider rounded-xl px-3 py-1.5 transform rotate-[-6deg] select-none">
                  🔐 تم السداد • الجنينة
                </div>
              </div>

            </div>

            {/* Modal actions */}
            <div className="bg-white/5 p-4 flex gap-2 justify-end border-t border-white/5">
              <button
                onClick={() => setSelectedInvoice(null)}
                className="text-xs font-semibold text-stone-400 hover:text-white px-4 py-2 rounded-xl cursor-pointer"
              >
                إغلاق
              </button>
              
              <button
                onClick={() => window.print()}
                className="bg-emerald-500 hover:bg-emerald-600 text-stone-950 px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              >
                <Printer size={14} />
                <span>طباعة الفاتورة 📄</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ======================= TEACHER PAYSLIP DETAIL MODAL ======================= */}
      {selectedTeacherPayslip && (
        <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-md z-100 flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl relative animate-fade-in" dir="rtl">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-lime-500 to-emerald-600 p-5 flex justify-between items-center text-stone-950">
              <div className="flex items-center gap-2">
                <Receipt size={22} className="animate-pulse" />
                <span className="font-black text-base text-stone-950">قسيمة تفصيل مستحقات المعلم الشريك</span>
              </div>
              <button 
                onClick={() => setSelectedTeacherPayslip(null)}
                className="hover:bg-stone-950/20 p-1.5 rounded-lg transition cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Payslip Body */}
            <div className="p-6 space-y-6 text-stone-100">
              
              {/* Header inside */}
              <div className="flex justify-between items-start border-b border-white/5 pb-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-black text-lime-400">{selectedTeacherPayslip.name}</h3>
                  <p className="text-[10px] text-stone-400">تخصص: {selectedTeacherPayslip.subject} • حالة السنتر: {selectedTeacherPayslip.status === "Seed" ? "بذرة (تحت التدريب)" : "شتلة (شريك نشط)"}</p>
                </div>
                <div className="text-left font-mono text-[10px] text-stone-400 space-y-0.5">
                  <div>القيد المالي: #PAY-{selectedTeacherPayslip.id.slice(0, 6).toUpperCase()}</div>
                  <div>الفترة المالية: يوليو 2026</div>
                </div>
              </div>

              {/* Calculations Box */}
              <div className="space-y-3">
                <h4 className="text-[10px] text-stone-400 font-bold uppercase">مفردات المعادلة المحاسبية لحساب المرتب:</h4>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-3 text-xs">
                  
                  {selectedTeacherPayslip.status === "Seed" ? (
                    <>
                      <div className="flex justify-between">
                        <span className="text-stone-400">الراتب الأساسي الثابت (Trainee Base):</span>
                        <span className="font-mono text-stone-200">{selectedTeacherPayslip.baseSalary.toLocaleString()} ج.م</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">حافز التدريب ورعاية الطلاب الإضافي:</span>
                        <span className="font-mono text-stone-200">0 ج.م</span>
                      </div>
                      <div className="flex justify-between border-t border-white/5 pt-2 font-bold text-amber-400">
                        <span>نوع الحساب:</span>
                        <span>بذرة متدرب (راتب مقطوع شهري)</span>
                      </div>
                    </>
                  ) : (
                    <>
                      {(() => {
                        const teacherClassBills = studentBills.filter(sb => sb.subject === selectedTeacherPayslip.subject && sb.status === "Paid");
                        const totalSubjectIncome = teacherClassBills.reduce((sum, b) => sum + b.rate, 0);
                        const teacherPayout = Math.round((totalSubjectIncome * selectedTeacherPayslip.splitPercentage) / 100);
                        const centerPayout = totalSubjectIncome - teacherPayout;

                        return (
                          <>
                            <div className="flex justify-between">
                              <span className="text-stone-400">إجمالي تحصيلات اشتراكات الطلاب الفعلي:</span>
                              <span className="font-mono text-stone-200">{totalSubjectIncome.toLocaleString()} ج.م</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-stone-400">نسبة تقاسم أرباح المدرس:</span>
                              <span className="font-mono text-stone-200">{selectedTeacherPayslip.splitPercentage}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-stone-400">حصة السنتر التشغيلية المتبقية:</span>
                              <span className="font-mono text-stone-200">{centerPayout.toLocaleString()} ج.م</span>
                            </div>
                            <div className="flex justify-between border-t border-white/5 pt-2 font-bold text-lime-400">
                              <span>نوع الحساب:</span>
                              <span>تقاسم أرباح (حسب الأداء)</span>
                            </div>
                          </>
                        );
                      })()}
                    </>
                  )}

                </div>
              </div>

              {/* Net Payout Sum */}
              <div className="border-t border-dashed border-white/10 pt-4 flex justify-between items-baseline">
                <span className="text-xs text-stone-300 font-bold">صافي مستحقات المدرس القابلة للصرف:</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black font-mono text-lime-400">
                    {calculateTeacherPayout(selectedTeacherPayslip).toLocaleString()}
                  </span>
                  <span className="text-xs text-stone-300 font-bold">جنيه مصري</span>
                </div>
              </div>

              <div className="text-[10px] text-stone-500 leading-normal">
                * يتم صرف المستحقات بناءً على الأوراق (الطلاب) التي قامت بتسديد الاشتراك الفعلي فقط. لا تُحتسب اشتراكات الطلاب المتأخرين في نسبة المعلم حتى يتم سدادها في السجل.
              </div>

            </div>

            {/* Modal actions */}
            <div className="bg-white/5 p-4 flex gap-2 justify-end border-t border-white/5">
              <button
                onClick={() => setSelectedTeacherPayslip(null)}
                className="text-xs font-semibold text-stone-400 hover:text-white px-4 py-2 rounded-xl cursor-pointer"
              >
                إغلاق
              </button>
              
              <button
                onClick={() => window.print()}
                className="bg-lime-500 hover:bg-lime-600 text-stone-950 px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              >
                <Printer size={14} />
                <span>طباعة مفردات المرتب 🧾</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
