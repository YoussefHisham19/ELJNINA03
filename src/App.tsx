import React, { useState, useEffect } from "react";
import ClassAnalytics from "./components/ClassAnalytics";
import HardwareRecommendations from "./components/HardwareRecommendations";
import FutureRoadmap from "./components/FutureRoadmap";
import AdminDashboard from "./components/AdminDashboard";
import { ClassItem } from "./types";
import { 
  Leaf, 
  Sprout, 
  TreePine, 
  Trees, 
  Layers, 
  Laptop, 
  Compass, 
  MapPin, 
  Users, 
  Calendar, 
  ShieldCheck,
  Award,
  Sparkles,
  BookOpen
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"analytics" | "hardware" | "roadmap" | "admin">("analytics");
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loadingClasses, setLoadingClasses] = useState(true);

  // Simulated Teacher Profile with Garden Role
  const [teacherProfile, setTeacherProfile] = useState({
    name: "أ. يوسف هشام",
    role: "شتلة نشطة (معلم فعال بالمنطقة)",
    location: "القاهرة، مصر",
    studentsCount: 85,
    classesCount: 3,
    joinedDate: "سبتمبر 2024"
  });

  // Fetch classes to pass to Admin Dashboard for real calculations
  const fetchAllClasses = async () => {
    try {
      const res = await fetch("/api/classes");
      const data = await res.json();
      if (data.success) {
        setClasses(data.classes);
      }
    } catch (err) {
      console.error("Error fetching classes in App component", err);
    } finally {
      setLoadingClasses(false);
    }
  };

  useEffect(() => {
    fetchAllClasses();
  }, [activeTab]);

  return (
    <div className="min-h-screen text-stone-100 flex flex-col font-sans relative overflow-x-hidden" dir="rtl">
      
      {/* Background Ambience Globs */}
      <div className="absolute top-[-10%] left-[-20%] w-[600px] h-[600px] rounded-full bg-forest-500/10 blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-15%] w-[500px] h-[500px] rounded-full bg-forest-500/8 blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[40%] right-[10%] w-[350px] h-[350px] rounded-full bg-earth-500/5 blur-[100px] pointer-events-none"></div>

      {/* Top Professional Elegant Glass Navigation Bar */}
      <header className="bg-stone-950/40 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18">
            
            {/* Logo / Title */}
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-forest-500 to-earth-600 text-white p-2.5 rounded-2xl shadow-lg shadow-forest-500/20 flex items-center justify-center">
                <Leaf size={22} className="animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-black text-white tracking-tight bg-gradient-to-l from-white via-forest-200 to-forest-400 bg-clip-text text-transparent">الجنينة</h1>
                  <span className="text-[9px] bg-forest-500/20 text-forest-300 px-2 py-0.5 rounded-full font-bold border border-forest-500/20">إيكو سيستم ذكي</span>
                </div>
                <p className="text-[10px] text-stone-400 font-semibold mt-0.5">إدارة أوراق الطلاب 🍃، تنمية المدرس البذرة 🌱 والشتلة 🌿، وتوسيع السنتر كشجرة 🌳</p>
              </div>
            </div>

            {/* Quick Profile Pill & Admin Quick Toggle */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setActiveTab(activeTab === "admin" ? "analytics" : "admin")}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${
                  activeTab === "admin"
                    ? "bg-forest-500 border-forest-400 text-white shadow-md shadow-forest-500/20"
                    : "bg-white/5 border-white/10 text-forest-400 hover:bg-white/10"
                }`}
              >
                <ShieldCheck size={14} />
                <span>{activeTab === "admin" ? "لوحة المعلم" : "لوحة الإدارة والأحصائيات 🛡️"}</span>
              </button>

              <div className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/5 px-3 py-1.5 rounded-2xl">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-forest-500 to-earth-500 text-white flex items-center justify-center font-bold text-xs shadow-md">
                  YH
                </div>
                <div className="text-right">
                  <span className="block text-xs font-bold text-white">{teacherProfile.name}</span>
                  <span className="block text-[9px] text-forest-400/80 font-bold">{teacherProfile.role}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Main Content Dashboard Layout */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8 z-10">
        
        {/* Metaphor Legend Banner - explanation of the concept */}
        <div className="glass-panel p-4.5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-l-4 border-l-forest-500">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-forest-500/10 text-forest-400 rounded-xl">
              <Sparkles size={20} className="animate-bounce" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white">فلسفة منصة "الجنينة" للأرشاد التعليمي:</h4>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-stone-300 mt-1.5 font-medium">
                <span className="flex items-center gap-1">🍃 <strong>الطالب:</strong> ورقة يانعة</span>
                <span className="flex items-center gap-1">🌱 <strong>المدرس الجديد:</strong> بذرة في بداية طريقها</span>
                <span className="flex items-center gap-1">🌿 <strong>المدرس النشط:</strong> شتلة أو شجرة صغيرة</span>
                <span className="flex items-center gap-1">🌳 <strong>السنتر:</strong> شجرة وارفة تروي المحيط</span>
                <span className="flex items-center gap-1">🏡 <strong>المدرسة:</strong> جنينة صغيرة غنّاء</span>
              </div>
            </div>
          </div>
          <span className="text-[10px] bg-forest-500/15 border border-forest-500/30 text-forest-300 px-3 py-1 rounded-lg font-black tracking-wide">
            رؤية زراعية متكاملة 🌾
          </span>
        </div>

        {activeTab !== "admin" && (
          <>
            {/* Welcome / Center Statistics Bento Hero */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Main Welcome Card - Glassmorphism style */}
              <div className="md:col-span-2 glass-panel p-6 rounded-3xl relative overflow-hidden flex flex-col justify-between min-h-[170px]">
                {/* Subtle Amber Glow Element */}
                <div className="absolute right-0 bottom-0 w-32 h-32 bg-forest-500/10 rounded-full blur-2xl pointer-events-none"></div>

                <div className="space-y-2 z-10">
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-forest-500/20 text-forest-300 px-2.5 py-1 rounded-full inline-block border border-forest-500/20">
                    رعاية بيئية تعليمية
                  </span>
                  <h2 className="text-2xl font-extrabold text-white leading-tight">بوابة المعلم والسنتر "الجنينة" 🍃</h2>
                  <p className="text-xs text-stone-300 leading-relaxed max-w-2xl mt-2 font-medium">
                    لوحة تحكم ذكية صُممت وفق المفهوم الزراعي لمساعدة المدرسين كـ <strong className="text-forest-400">شتلات</strong> ومديري المراكز كـ <strong className="text-forest-400">أشجار</strong> على رعاية أوراقهم (الطلاب)، وتحسين التربة التقنية للسنتر بدعم من الذكاء الاصطناعي.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-4 border-t border-white/5 text-xs text-stone-400 font-medium z-10 mt-4">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-forest-400" />
                    <span>{teacherProfile.location}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-forest-400" />
                    <span>تاريخ الغرس: {teacherProfile.joinedDate}</span>
                  </span>
                </div>
              </div>

              {/* KPI Stats Card */}
              <div className="glass-panel p-6 rounded-3xl flex flex-col justify-between relative overflow-hidden">
                <div className="absolute left-0 top-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none"></div>
                <h3 className="text-xs font-black text-stone-400 uppercase tracking-wider">حيوية الجنينة اليوم</h3>
                
                <div className="grid grid-cols-2 gap-4 py-4">
                  <div className="bg-white/5 border border-white/5 p-3.5 rounded-2xl">
                    <span className="text-[10px] text-stone-400 block">الأشجار (المجموعات)</span>
                    <span className="text-xl font-black font-mono text-white block mt-1">{classes.length || teacherProfile.classesCount} مجموعات</span>
                  </div>
                  <div className="bg-white/5 border border-white/5 p-3.5 rounded-2xl">
                    <span className="text-[10px] text-stone-400 block">الأوراق (الطلاب)</span>
                    <span className="text-xl font-black font-mono text-forest-400 block mt-1">
                      {classes.reduce((sum, c) => sum + c.students.length, 0) || teacherProfile.studentsCount} ورقة
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl self-start">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>جميع الأوراق مرتوية ومتفاعلة</span>
                </div>
              </div>

            </div>

            {/* Feature Tabs Controller Selector - Glassmorphic pills */}
            <div className="bg-[#0a1611]/80 backdrop-blur-xl border border-white/5 p-1.5 rounded-2xl max-w-4xl mx-auto grid grid-cols-3 gap-2 shadow-xl">
              
              <button
                onClick={() => setActiveTab("analytics")}
                className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs transition duration-200 cursor-pointer ${
                  activeTab === "analytics" 
                    ? "bg-forest-500 text-white font-black shadow-md shadow-forest-500/20" 
                    : "text-stone-300 hover:bg-white/5"
                }`}
              >
                <Layers size={16} />
                <span>إدارة المجموعات والأوراق</span>
              </button>

              <button
                onClick={() => setActiveTab("hardware")}
                className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs transition duration-200 cursor-pointer ${
                  activeTab === "hardware" 
                    ? "bg-forest-500 text-white font-black shadow-md shadow-forest-500/20" 
                    : "text-stone-300 hover:bg-white/5"
                }`}
              >
                <Laptop size={16} />
                <span>ميزانية ترشيح أجهزة السنتر</span>
              </button>

              <button
                onClick={() => setActiveTab("roadmap")}
                className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs transition duration-200 cursor-pointer ${
                  activeTab === "roadmap" 
                    ? "bg-forest-500 text-white font-black shadow-md shadow-forest-500/20" 
                    : "text-stone-300 hover:bg-white/5"
                }`}
              >
                <Compass size={16} />
                <span>خارطة طريق نمو المدرس 🌱</span>
              </button>

            </div>
          </>
        )}

        {/* Active Module Stage Wrapper */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-2xl">
          {activeTab === "analytics" && <ClassAnalytics />}
          {activeTab === "hardware" && <HardwareRecommendations />}
          {activeTab === "roadmap" && <FutureRoadmap />}
          {activeTab === "admin" && (
            <AdminDashboard 
              classes={classes} 
              onBackToApp={() => setActiveTab("analytics")} 
            />
          )}
        </div>

      </main>

      {/* Elegant Footer with Credits & Context */}
      <footer className="bg-stone-950/60 backdrop-blur-md border-t border-white/5 py-8 mt-16 text-center text-xs text-stone-400 space-y-2">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-semibold">© 2026 تطبيق "الجنينة" للتعليم الذكي ورعاية الكفاءات التعليمية.</p>
          <div className="flex gap-4 text-[11px] font-medium text-stone-300">
            <span className="flex items-center gap-1 text-emerald-400">🍃 رعاية مستمرة لأوراق المعرفة</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-forest-400">🌿 تطوير مستدام لشتلات وبذور المعلمين</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
