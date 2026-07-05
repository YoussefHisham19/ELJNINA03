import React, { useState, useEffect } from "react";
import { HardwareRecommendationResponse, HardwareItem } from "../types";
import { 
  Laptop, 
  HelpCircle, 
  Sparkles, 
  AlertCircle, 
  DollarSign, 
  Cpu, 
  Maximize2, 
  Settings, 
  Layers,
  ChevronDown,
  MonitorCheck,
  CheckCircle2,
  Plus,
  Minus,
  Trash2,
  Calculator,
  AlertTriangle,
  PlusCircle,
  TrendingDown,
  Info
} from "lucide-react";

interface CalcItem extends HardwareItem {
  id: string;
  selected: boolean;
}

export default function HardwareRecommendations() {
  const [studentCount, setStudentCount] = useState<number>(30);
  const [teachingStyle, setTeachingStyle] = useState<string>("Hybrid (مدمج - حضور وأونلاين)");
  const [baseBudget, setBaseBudget] = useState<number>(100000);
  const [centerType, setCenterType] = useState<string>("مركز تعليمي متوسط (Medium Learning Center)");
  const [customNeeds, setCustomNeeds] = useState<string>("");

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [recommendation, setRecommendation] = useState<HardwareRecommendationResponse | null>(null);

  // Core Calculator State
  const [calcItems, setCalcItems] = useState<CalcItem[]>([]);

  // Custom Item Form State
  const [showCustomForm, setShowCustomForm] = useState<boolean>(false);
  const [customItemName, setCustomItemName] = useState("");
  const [customItemCategory, setCustomItemCategory] = useState("أثاث وتجهيزات أخرى (Furniture / Accessories)");
  const [customItemPrice, setCustomItemPrice] = useState<number | "">("");
  const [customItemQty, setCustomItemQty] = useState<number>(1);
  const [customItemImportance, setCustomItemImportance] = useState("مهم (High)");

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/recommend-devices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentCount,
          teachingStyle,
          baseBudget,
          centerType,
          customNeeds
        })
      });
      const data = await res.json();
      if (data.success) {
        setRecommendation(data.data);
        const mapped = data.data.recommendations.map((item: HardwareItem, idx: number) => ({
          ...item,
          id: `gen-${idx}-${Date.now()}`,
          selected: true
        }));
        setCalcItems(mapped);
      } else {
        setError(data.error || "عذراً، فشل في توليد التوصيات. تأكد من إعداد مفتاح GEMINI_API_KEY.");
      }
    } catch (err) {
      setError("حدث خطأ أثناء الاتصال بالخادم الذكي لتوليد التوصيات.");
    } finally {
      setLoading(false);
    }
  };

  // Pre-seed a quick initial response so user doesn't see a blank screen before querying
  const loadPreseededMock = () => {
    const mockRec: HardwareRecommendationResponse = {
      currency: "EGP",
      budgetEfficiencySummary: "تعتبر هذه الميزانية (100,000 ج.م) ممتازة ومثالية لإنشاء وتجهيز قاعة تدريسية متوسطة ذكية بنسبة كفاءة تصل إلى 92%، حيث تتيح لنا توزيع البنود بين أجهزة العرض الأساسية والشبكات لضمان تفاعل رائع للطلاب.",
      recommendations: [
        {
          category: "شاشات تفاعلية (Interactive Screen)",
          itemName: "Smart Interactive Flat Panel 65 Inch UHD",
          quantity: 1,
          estimatedUnitPrice: 48000,
          importance: "حاسم جداً (Crucial)",
          technicalSpecifications: "65 Inch 4K UHD, Multi-Touch 20 Points, Built-in Android OS & Screencast",
          educationalValue: "تتيح للمعلم كتابة الشروحات بخط اليد رقمياً وعرض الدروس التفاعلية ومشاركة شاشات الطلاب فوراً لمضاعفة الانتباه."
        },
        {
          category: "أجهزة كمبيوتر للمعلم (Teacher Laptop)",
          itemName: "Dell Vostro Intel Core i5 Laptop",
          quantity: 1,
          estimatedUnitPrice: 24000,
          importance: "حاسم جداً (Crucial)",
          technicalSpecifications: "Intel Core i5 (12th Gen), 16GB RAM, 512GB NVMe SSD, Intel Iris Xe Graphics",
          educationalValue: "الجهاز الأساسي للمعلم لإدارة البث المباشر، رصد الدرجات عبر المنصة، وربط الشاشة الذكية بدون أي بطء."
        },
        {
          category: "أنظمة الصوت (Sound & Microphones)",
          itemName: "Wireless UHF Collar Microphone + Active Speaker Set",
          quantity: 1,
          estimatedUnitPrice: 8500,
          importance: "مهم جداً (High)",
          technicalSpecifications: "Dual-Channel UHF Wireless Lapel Mic, 80W Active Speaker with Bluetooth & AUX input",
          educationalValue: "يضمن وصول صوت المعلم بوضوح تام لكل الطلاب في آخر القاعة وتجنب إرهاق الأحبال الصوتية للمعلم."
        },
        {
          category: "شبكات وواي فاي (Networking & Wi-Fi Router)",
          itemName: "TP-Link Archer AX73 AX5400 Router",
          quantity: 1,
          estimatedUnitPrice: 6500,
          importance: "مهم جداً (High)",
          technicalSpecifications: "Wi-Fi 6, Dual-Band Gigabit, 6 External Antennas, Supports 80+ connected devices",
          educationalValue: "توفير اتصال مستقر وسريع جداً لشاشات العرض الذكية وهواتف الطلاب لإجراء الاختبارات التفاعلية اللحظية بدون انقطاع."
        },
        {
          category: "كاميرا بث احترافية (Webcam for Hybrid Streaming)",
          itemName: "Logitech C922 Pro Stream Webcam",
          quantity: 1,
          estimatedUnitPrice: 5500,
          importance: "متوسط الأهمية (Medium)",
          technicalSpecifications: "Full HD 1080p at 30fps, Hyperfast HD 720p at 60fps, Auto-focus & Stereo Audio",
          educationalValue: "تتيح للطلاب الحاضرين عن بُعد رؤية السبورة البيضاء والمعلم بجودة ممتازة وسلاسة عالية."
        }
      ],
      setupGuide: "1. قم بتركيب الشاشة التفاعلية على ارتفاع 120 سم من مستوى الأرض لسهولة تفاعل الطلاب والمعلم.\n2. ضع جهاز الواي فاي بمكان مرتفع ومكشوف في منتصف القاعة لتوزيع الإشارة بالتساوي.\n3. اربط لاب توب المعلم بالشاشة التفاعلية سلكياً عبر كابل HDMI 2.0 وكابل USB Touch لتمكين التاتش.",
      costSavingsTips: "يمكنك البدء بالشاشة اللوحية الذكية ولاب توب المعلم أولاً (المرحلة الأولى)، وتأجيل شراء كاميرا البث الاحترافية والميكروفون اللاسلكي للمرحلة الثانية مع توسع المركز لتقليل الضغط المالي المبدئي."
    };

    setRecommendation(mockRec);
    setCalcItems(mockRec.recommendations.map((item, idx) => ({
      ...item,
      id: `pre-${idx}`,
      selected: true
    })));
  };

  // Pre-seed mock on component load so the page is populated
  useEffect(() => {
    loadPreseededMock();
  }, []);

  // CALCULATOR ACTIONS
  const toggleItemSelection = (id: string) => {
    setCalcItems(prev => prev.map(item => item.id === id ? { ...item, selected: !item.selected } : item));
  };

  const updateItemQuantity = (id: string, qty: number) => {
    setCalcItems(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, qty) } : item));
  };

  const updateItemPrice = (id: string, price: number) => {
    setCalcItems(prev => prev.map(item => item.id === id ? { ...item, estimatedUnitPrice: Math.max(0, price) } : item));
  };

  const deleteItem = (id: string) => {
    setCalcItems(prev => prev.filter(item => item.id !== id));
  };

  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customItemName.trim() || !customItemPrice) return;

    const newItem: CalcItem = {
      id: `custom-${Date.now()}`,
      category: customItemCategory,
      itemName: customItemName,
      quantity: Number(customItemQty),
      estimatedUnitPrice: Number(customItemPrice),
      importance: customItemImportance,
      technicalSpecifications: "إدخال يدوي مخصص من قبل مدير السنتر",
      educationalValue: "بند إضافي تم إدراجه ذاتياً لموازنة وتصميم التربة التكنولوجية للسنتر والطلاب.",
      selected: true
    };

    setCalcItems(prev => [...prev, newItem]);
    setCustomItemName("");
    setCustomItemPrice("");
    setCustomItemQty(1);
    setShowCustomForm(false);
  };

  // Preset Filters
  const selectAll = () => {
    setCalcItems(prev => prev.map(item => ({ ...item, selected: true })));
  };

  const deselectAll = () => {
    setCalcItems(prev => prev.map(item => ({ ...item, selected: false })));
  };

  const selectCrucialOnly = () => {
    setCalcItems(prev => prev.map(item => ({
      ...item,
      selected: item.importance.includes("حاسم") || item.importance.includes("Crucial")
    })));
  };

  // LIVE CALCULATIONS
  const currentTotal = calcItems
    .filter(item => item.selected)
    .reduce((sum, item) => sum + (item.quantity * item.estimatedUnitPrice), 0);

  const budgetMargin = baseBudget - currentTotal;
  const isOverBudget = currentTotal > baseBudget;
  const budgetPercentage = baseBudget > 0 ? Math.min(100, Math.round((currentTotal / baseBudget) * 100)) : 0;

  return (
    <div className="space-y-8" dir="rtl">
      {/* Top Description Header */}
      <div className="border-b border-earth-200 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-forest-700">مستشار ترشيح الأجهزة والميزانيات التفاعلية</h2>
          <p className="text-sm text-forest-500 mt-1">توصيات تفصيلية مخصصة للأجهزة التي يحتاجها مركزك التعليمي مع حاسبة ذكية تفاعلية للتحكم في الكميات والمشتريات وتتبع الموازنة لحظة بلحظة.</p>
        </div>
        <button
          onClick={loadPreseededMock}
          className="text-xs bg-earth-100 hover:bg-earth-200 text-earth-800 font-semibold px-4 py-2.5 rounded-xl transition duration-200 cursor-pointer shadow-xs border border-earth-200"
        >
          إعادة شحن الميزانية النموذجية الافتراضية
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Hardware Inputs Form */}
        <div className="lg:col-span-1 bg-white border border-earth-200 p-6 rounded-2xl shadow-sm h-fit space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-earth-100 text-forest-700">
            <Settings size={18} />
            <h3 className="font-bold">مواصفات وإمكانيات القاعة</h3>
          </div>

          <form onSubmit={handleRecommend} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-forest-600 mb-1.5">نوع المركز أو المؤسسة</label>
              <select
                value={centerType}
                onChange={(e) => setCenterType(e.target.value)}
                className="w-full text-xs bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-3 py-2.5 text-forest-700 font-medium cursor-pointer"
              >
                <option value="مركز تعليمي متوسط (Medium Learning Center)">مركز تعليمي متوسط (10-40 طالب)</option>
                <option value="قاعة مركز تعليمي كبرى (Large Center Center)">قاعة كبرى / سنتر تعليمي كبير (أكثر من 50 طالب)</option>
                <option value="فصول مدرسة خاصة أو لغات (School Classroom)">فصل مدرسة لغات ذكي</option>
                <option value="استوديو تصوير منزلي للمعلم (Teacher Home Studio)">استوديو منزلي خاص بالمعلم للبث والتسجيل</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-600 mb-1.5">عدد الطلاب المتوقع في القاعة الواحدة</label>
              <input
                type="number"
                value={studentCount}
                onChange={(e) => setStudentCount(parseInt(e.target.value, 10) || 10)}
                className="w-full text-xs bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-4 py-2.5 text-forest-700 font-mono"
                min="5"
                max="300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-600 mb-1.5">أسلوب وطريقة التدريس الأساسية</label>
              <select
                value={teachingStyle}
                onChange={(e) => setTeachingStyle(e.target.value)}
                className="w-full text-xs bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-3 py-2.5 text-forest-700 font-medium cursor-pointer"
              >
                <option value="Hybrid (مدمج - حضور وأونلاين)">مدمج (بث مباشر + حضور في القاعة)</option>
                <option value="Traditional Physical Interactive (حضور فعلي تفاعلي)">حضور فعلي بالكامل مع تفاعل رقمي</option>
                <option value="100% Online Recorded & Streaming (أونلاين بالكامل)">تسجيل وبث دروس أونلاين بالكامل من الاستوديو</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-600 mb-1.5">الميزانية المقررة المستهدفة (بالجنيه المصري)</label>
              <input
                type="number"
                value={baseBudget}
                step="5000"
                onChange={(e) => setBaseBudget(parseInt(e.target.value, 10) || 5000)}
                className="w-full text-xs bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-4 py-2.5 text-forest-700 font-mono font-bold"
                min="1000"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-600 mb-1.5">طلبات خاصة أو ملاحظات تهمك (اختياري)</label>
              <textarea
                value={customNeeds}
                onChange={(e) => setCustomNeeds(e.target.value)}
                placeholder="أريد التركيز على شاشة تفاعلية باللمس / أهتم جداً بجودة الصوت / أريد خيارات اقتصادية..."
                className="w-full text-xs bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-4 py-2.5 text-forest-700 h-20 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-forest-500 hover:bg-forest-600 disabled:bg-forest-300 text-white font-bold py-3 rounded-xl transition duration-200 text-sm shadow-sm cursor-pointer"
            >
              <Sparkles size={16} />
              <span>{loading ? "جاري التوصية والتحليل..." : "تحديث توصيات الأجهزة"}</span>
            </button>
          </form>

          {/* Quick presets controller */}
          <div className="pt-4 border-t border-earth-100 space-y-2.5">
            <span className="block text-[10px] font-bold text-forest-500 uppercase tracking-wider">تحكم سريع بالآلة الحاسبة:</span>
            <div className="grid grid-cols-3 gap-1.5 text-center">
              <button
                type="button"
                onClick={selectAll}
                className="bg-earth-50 hover:bg-earth-100 border border-earth-200 text-forest-700 text-[10px] font-bold py-2 rounded-lg transition cursor-pointer"
              >
                تحديد الكل
              </button>
              <button
                type="button"
                onClick={deselectAll}
                className="bg-earth-50 hover:bg-earth-100 border border-earth-200 text-forest-700 text-[10px] font-bold py-2 rounded-lg transition cursor-pointer"
              >
                إلغاء الكل
              </button>
              <button
                type="button"
                onClick={selectCrucialOnly}
                className="bg-earth-50 hover:bg-earth-100 border border-earth-200 text-forest-700 text-[10px] font-bold py-2 rounded-lg transition cursor-pointer"
              >
                الحاسمة فقط
              </button>
            </div>
          </div>
        </div>

        {/* Output Stage / Calculator interface */}
        <div className="lg:col-span-2 space-y-6">
          {error && (
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-amber-800 flex items-center gap-3 text-xs leading-relaxed">
              <AlertCircle size={18} className="text-amber-600 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {recommendation && (
            <div className="space-y-6">
              
              {/* INTERACTIVE BUDGET CALCULATOR SUMMARY BOARD */}
              <div className="bg-gradient-to-br from-forest-50 to-white border border-forest-100 p-6 rounded-2xl shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h4 className="text-base font-bold text-forest-700 flex items-center gap-2">
                    <Calculator size={18} className="text-forest-500" />
                    <span>حاسبة ميزانية السنتر التفاعلية (محدثة لحظياً)</span>
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-forest-500">الميزانية المستهدفة:</span>
                    <span className="text-xs bg-forest-100 border border-forest-200 text-forest-700 font-mono font-bold px-3 py-1 rounded-lg">
                      {baseBudget.toLocaleString()} EGP
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div className="bg-white/80 p-3.5 rounded-xl border border-forest-100/50">
                    <span className="text-[10px] text-forest-500 font-bold block">إجمالي أجهزة الموازنة</span>
                    <span className="text-xl font-mono font-black text-forest-700 mt-1 block">
                      {currentTotal.toLocaleString()} <span className="text-xs font-semibold">EGP</span>
                    </span>
                  </div>

                  <div className="bg-white/80 p-3.5 rounded-xl border border-forest-100/50">
                    <span className="text-[10px] text-forest-500 font-bold block">فارق ميزانية السنتر</span>
                    <span className={`text-xl font-mono font-black mt-1 block ${isOverBudget ? "text-rose-600" : "text-emerald-600"}`}>
                      {budgetMargin >= 0 ? "+" : ""}{budgetMargin.toLocaleString()} <span className="text-xs font-semibold">EGP</span>
                    </span>
                  </div>

                  <div className="bg-white/80 p-3.5 rounded-xl border border-forest-100/50 flex flex-col justify-center">
                    <span className="text-[10px] text-forest-500 font-bold block mb-1">النسبة المستهلكة من السقف</span>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-earth-100 h-2.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-300 ${isOverBudget ? "bg-rose-500" : "bg-emerald-500"}`}
                          style={{ width: `${budgetPercentage}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-mono font-bold text-forest-700 shrink-0">{budgetPercentage}%</span>
                    </div>
                  </div>
                </div>

                {/* Budget Limit Warnings & Dynamic Savings Tips */}
                {isOverBudget ? (
                  <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl flex items-start gap-2.5 text-xs text-amber-800 leading-relaxed">
                    <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold block">تجاوز الميزانية التقديرية!</strong>
                      <span>نوصي بإلغاء تحديد الأجهزة غير الأساسية (مثل كاميرا البث إذا كنت تدرس حضورياً فقط) أو خفض الكميات لإرجاع الموازنة للمنطقة الخضراء الآمنة.</span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-emerald-50/50 border border-emerald-100 p-3.5 rounded-xl flex items-start gap-2.5 text-xs text-emerald-800 leading-relaxed">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold block">الموازنة الحالية متوافقة وخضراء!</strong>
                      <span>مجموع تكلفة التجهيزات المحددة يقع في نطاق الميزانية المعتمدة. يمكنك المضي قدماً في الاستحواذ والتجهيز.</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Add Custom Hardware Item section */}
              <div className="bg-white border border-earth-200 rounded-2xl overflow-hidden shadow-xs">
                <button
                  type="button"
                  onClick={() => setShowCustomForm(!showCustomForm)}
                  className="w-full bg-earth-50 hover:bg-earth-100 p-4 flex items-center justify-between text-xs font-bold text-forest-700 transition cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <PlusCircle size={16} className="text-forest-500" />
                    <span>هل تملك أجهزة أخرى أو تجهيزات تريد إضافتها للميزانية وحسابها؟ (أثاث، تكييف، دهان...)</span>
                  </span>
                  <ChevronDown size={14} className={`transform transition ${showCustomForm ? "rotate-180" : ""}`} />
                </button>

                {showCustomForm && (
                  <form onSubmit={handleAddCustomItem} className="p-5 border-t border-earth-200 space-y-4 bg-earth-50/20">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] text-forest-600 font-bold block">اسم البند الإضافي</label>
                        <input
                          type="text"
                          placeholder="مثال: مكييف هواء كاريير"
                          value={customItemName}
                          onChange={(e) => setCustomItemName(e.target.value)}
                          className="w-full text-xs bg-white border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-3 py-2 text-forest-700"
                          required
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-forest-600 font-bold block">التصنيف والنوع</label>
                        <select
                          value={customItemCategory}
                          onChange={(e) => setCustomItemCategory(e.target.value)}
                          className="w-full text-xs bg-white border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-3 py-2 text-forest-700 cursor-pointer"
                        >
                          <option value="أجهزة عرض ذكية">أجهزة عرض ذكية</option>
                          <option value="شبكات وواي فاي">شبكات وواي فاي</option>
                          <option value="صوتيات وميكروفونات">صوتيات وميكروفونات</option>
                          <option value="أثاث ومستلزمات">أثاث ومستلزمات (مقاعد، سبورة)</option>
                          <option value="أعمال صيانة وتجهيز مقر">أعمال صيانة وتجهيز مقر (دهانات، إضاءة)</option>
                          <option value="أخرى">أخرى</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-forest-600 font-bold block">التكلفة التقديرية للقطعة (ج.م)</label>
                        <input
                          type="number"
                          value={customItemPrice}
                          onChange={(e) => setCustomItemPrice(e.target.value !== "" ? Number(e.target.value) : "")}
                          className="w-full text-xs bg-white border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-3 py-2 text-forest-700 font-mono"
                          required
                          min="0"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-forest-600 font-bold block">الكمية المطلوبة</label>
                        <input
                          type="number"
                          value={customItemQty}
                          onChange={(e) => setCustomItemQty(Math.max(1, Number(e.target.value)))}
                          className="w-full text-xs bg-white border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-3 py-2 text-forest-700 font-mono"
                          min="1"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setShowCustomForm(false)}
                        className="px-3 py-1.5 rounded-lg border border-earth-200 hover:bg-earth-50 text-forest-500 font-bold transition cursor-pointer"
                      >
                        إلغاء
                      </button>
                      <button
                        type="submit"
                        className="bg-forest-500 hover:bg-forest-600 text-white font-bold px-4 py-1.5 rounded-lg transition shadow-xs cursor-pointer"
                      >
                        إضافة مادة للموازنة
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* RECOMMENDED & CUSTOM HARDWARE CALCULATOR ITEMS LIST */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-bold text-earth-800 tracking-wider flex items-center gap-2">
                    <Layers size={16} className="text-forest-500" />
                    <span>تفاصيل الأجهزة المقترحة والمضافة (تفاعلية للحساب)</span>
                  </h4>
                  <span className="text-[10px] font-bold text-forest-400">تحكم بالدمج والكمية والأسعار:</span>
                </div>

                {calcItems.map((item) => (
                  <div 
                    key={item.id} 
                    className={`bg-white border p-4 rounded-xl shadow-xs transition-all duration-300 flex flex-col md:flex-row justify-between gap-4 ${
                      item.selected 
                        ? "border-forest-200 bg-white" 
                        : "border-earth-100 bg-earth-50/40 opacity-60"
                    }`}
                  >
                    {/* Item Info section */}
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Selector Checkbox */}
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={item.selected}
                            onChange={() => toggleItemSelection(item.id)}
                            className="w-4 h-4 rounded border-earth-300 text-forest-600 focus:ring-forest-500 cursor-pointer"
                          />
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            item.selected ? "bg-earth-100 text-earth-800" : "bg-stone-100 text-stone-500"
                          }`}>
                            {item.category}
                          </span>
                        </label>

                        <span className="text-[10px] font-bold bg-forest-100 text-forest-600 px-2 py-0.5 rounded-full">
                          {item.importance}
                        </span>

                        {item.id.startsWith("custom-") && (
                          <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                            بند يدوي مضاف
                          </span>
                        )}
                      </div>

                      <h5 className={`font-bold text-sm text-forest-700 ${!item.selected ? "line-through text-stone-400" : ""}`}>
                        {item.itemName}
                      </h5>
                      
                      <div className="space-y-1.5">
                        <p className="text-xs text-forest-600 flex items-center gap-2 bg-earth-50 p-2 rounded-lg border border-earth-100">
                          <Cpu size={12} className="text-earth-600 flex-shrink-0" />
                          <span><strong>المواصفات:</strong> {item.technicalSpecifications}</span>
                        </p>
                        <p className="text-xs text-forest-500 flex items-center gap-1.5">
                          <CheckCircle2 size={12} className="text-forest-500 flex-shrink-0" />
                          <span>{item.educationalValue}</span>
                        </p>
                      </div>
                    </div>

                    {/* Quantity & Pricing Controls */}
                    <div className="md:border-r md:border-earth-100 md:pr-4 flex flex-col justify-between items-end min-w-[170px] bg-earth-50/50 p-3 md:bg-transparent rounded-lg space-y-3">
                      
                      {/* Quantity adjuster controls */}
                      <div className="flex items-center justify-between w-full md:justify-end gap-2">
                        <span className="text-[11px] text-forest-500 font-bold block md:hidden">الكمية:</span>
                        <div className="flex items-center border border-earth-200 bg-white rounded-lg overflow-hidden">
                          <button
                            type="button"
                            onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                            className="p-1 px-2.5 bg-earth-50 hover:bg-earth-100 text-forest-600 transition font-bold"
                          >
                            <Minus size={10} />
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateItemQuantity(item.id, Number(e.target.value))}
                            className="w-10 text-center text-xs border-none font-mono font-bold text-forest-700 focus:outline-none focus:ring-0 p-0"
                            min="1"
                          />
                          <button
                            type="button"
                            onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                            className="p-1 px-2.5 bg-earth-50 hover:bg-earth-100 text-forest-600 transition font-bold"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                      </div>

                      {/* Pricing adjuster controls */}
                      <div className="w-full">
                        <div className="flex justify-between items-center text-[10px] text-forest-400 mb-1">
                          <span>سعر وحدة تقديري/معدل:</span>
                          <span className="font-mono text-[9px]">EGP</span>
                        </div>
                        <input
                          type="number"
                          value={item.estimatedUnitPrice}
                          onChange={(e) => updateItemPrice(item.id, Number(e.target.value))}
                          className="w-full text-left text-xs bg-white border border-earth-200 focus:border-forest-500 focus:outline-none rounded px-2 py-1 text-forest-700 font-mono font-semibold"
                          min="0"
                        />
                      </div>

                      {/* Dynamic Total subtotal per item */}
                      <div className="w-full flex justify-between items-center pt-2 border-t border-earth-100/50">
                        <span className="text-[10px] text-forest-400">إجمالي البند:</span>
                        <span className="font-mono font-bold text-xs text-forest-600">
                          {(item.quantity * item.estimatedUnitPrice).toLocaleString()} EGP
                        </span>
                      </div>

                      {/* Trash action for custom items */}
                      {item.id.startsWith("custom-") && (
                        <button
                          type="button"
                          onClick={() => deleteItem(item.id)}
                          className="text-rose-500 hover:text-rose-600 p-1 rounded-md transition duration-150 flex items-center gap-1 text-[10px] self-start md:self-end mt-1 cursor-pointer"
                        >
                          <Trash2 size={12} />
                          <span>إلغاء البند المخصص</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Deployment Guide & Saving Tips */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-earth-200 p-5 rounded-2xl space-y-3">
                  <h5 className="text-xs font-bold text-forest-700 border-b border-earth-100 pb-2 flex items-center gap-1.5">
                    <Info size={14} className="text-forest-500" />
                    <span>خطوات وإرشادات التجهيز والتركيب</span>
                  </h5>
                  <p className="text-xs text-forest-600 whitespace-pre-line leading-relaxed">
                    {recommendation.setupGuide}
                  </p>
                </div>
                <div className="bg-white border border-earth-200 p-5 rounded-2xl space-y-3">
                  <h5 className="text-xs font-bold text-earth-700 border-b border-earth-100 pb-2 flex items-center gap-1.5">
                    <TrendingDown size={14} className="text-earth-500" />
                    <span>نصائح التوفير والبدائل الذكية</span>
                  </h5>
                  <p className="text-xs text-forest-600 whitespace-pre-line leading-relaxed">
                    {recommendation.costSavingsTips}
                  </p>
                </div>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
