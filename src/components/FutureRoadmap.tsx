import React, { useState } from "react";
import { GrowthRoadmapResponse, CareerPhase } from "../types";
import { 
  Compass, 
  Sparkles, 
  AlertCircle, 
  Calendar, 
  MapPin, 
  BookOpen, 
  Award, 
  CheckCircle, 
  ChevronLeft,
  Briefcase,
  Star,
  Users
} from "lucide-react";

export default function FutureRoadmap() {
  const [currentLevel, setCurrentLevel] = useState<string>("معلم تقليدي (دروس خصوصية أو مدرسة تقليدية)");
  const [targetGoal, setTargetGoal] = useState<string>("إطلاق مركز تعليمي متكامل ذكي وبناء هوية رقمية للمعلم (EdTech Entrepreneur)");
  const [subject, setSubject] = useState<string>("الفيزياء والرياضيات (Physics & Math)");
  const [timelineYears, setTimelineYears] = useState<string>("2");
  const [currentSkills, setCurrentSkills] = useState<string>("شرح ممتاز للمنهج، تعامل بسيط جداً مع برامج الأوفيس والزوم.");

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [roadmap, setRoadmap] = useState<GrowthRoadmapResponse | null>(null);

  const handleGenerateRoadmap = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentLevel,
          targetGoal,
          subject,
          timelineYears,
          currentSkills
        })
      });
      const data = await res.json();
      if (data.success) {
        setRoadmap(data.data);
      } else {
        setError(data.error || "فشل في رسم خارطة الطريق المهنية. يرجى التأكد من إعداد مفتاح GEMINI_API_KEY.");
      }
    } catch (err) {
      setError("حدث خطأ أثناء التواصل مع خادم التخطيط الذكي.");
    } finally {
      setLoading(false);
    }
  };

  // Pre-seeded roadmap for easy starting or demonstration
  const loadPreseededRoadmap = () => {
    setRoadmap({
      timelineOverview: "هذه الرحلة مصممة بعناية لتتحول من كود معلم 'بذرة' جديد يستعد للغرس، لتكبر وتصبح 'شتلة' نشطة ترعى الأوراق (الطلاب)، وصولاً إلى شجرة راسخة تملأ السنتر والمنطقة، ثم تؤسس 'جنينة صغيرة' (مدرسة متكاملة) ذات أثر تعليمي مستدام ورائد.",
      timeframeNeeded: "24 شهر (سنتان)",
      phases: [
        {
          phaseTitle: "مرحلة البذرة 🌱: بناء الجذور والتأسيس المعرفي والتقني",
          duration: "الشهر الأول إلى السادس",
          requiredSkills: ["إدارة مجموعات الطلاب السحابية", "إنتاج محتوى تفاعلي مشوق", "التصميم الرقمي لرعاية الفروع والدروس"],
          recommendedCertifications: ["شهادة معلم جوجل المعتمد - المستوى الأول (Google Certified Educator L1)", "دورة تصميم وتطوير المحتوى التفاعلي"],
          actionSteps: [
            "تأسيس الهوية الرقمية للمعلم (البذرة) لبناء روابط قوية مع المجتمع التعليمي.",
            "استبدال الدفاتر الورقية بنظام رقمي سحابي لتتبع حضور الأوراق (الطلاب) بنسبة 100%.",
            "تسجيل وبث مقاطع شرح تفاعلية قصيرة لتغذية عقول الطلاب وبناء ثقة متبادلة."
          ],
          milestoneCheck: "اكتمال بناء الجذور الرقمية وجمع أول 500 ورقة (طالب) متابع عبر المنظومة السحابية."
        },
        {
          phaseTitle: "مرحلة الشتلة 🌿: بدء الغرس الفعال ورعاية أوراق الشجر",
          duration: "الشهر السابع إلى الثاني عشر",
          requiredSkills: ["تشغيل الشاشات الذكية التفاعلية باحترافية", "تحليل معدلات التفاعل اليومي للأوراق", "التعليم المدمج والهجين"],
          recommendedCertifications: ["شهادة معلم مايكروسوفت المبدع (MIE)", "دورة استراتيجيات التعلم المعتمدة للطلاب"],
          actionSteps: [
            "تجهيز بيئة الصفوف بأول لوح تفاعلي يدعم نمو الشتلة ويعزز استجابة الطلاب.",
            "إطلاق بنوك اختبارات ذكية ومؤتمتة تقيس حيوية وفهم الأوراق فور انتهاء الحصة.",
            "تطبيق نظام 'الفصل المقلوب' لإتاحة الفرصة للطلاب للتفاعل والمشاركة أثناء الحصص بمرونة كاملة."
          ],
          milestoneCheck: "ارتفاع نسبة حضور وتفاعل الأوراق (الطلاب) إلى أكثر من 90% واستقرار الشتلة في تربتها التعليمية."
        },
        {
          phaseTitle: "مرحلة الشجرة الوارفة 🌳: الريادة السنترية وتأسيس الجنينة الكبرى",
          duration: "الشهر الثالث عشر إلى الرابع والعشرون",
          requiredSkills: ["إدارة السناتر (الأشجار) والمنصات الرقمية الكبرى (LMS)", "تحليلات البيانات الضخمة", "القيادة التربوية وإدارة شؤون المعلمين الجدد"],
          recommendedCertifications: ["دبلومة إدارة المنشآت التعليمية الحديثة", "شهادة متخصص منصات التعلم الإلكتروني الشاملة"],
          actionSteps: [
            "إطلاق منصة 'الجنينة' الخاصة بالمعلم والسنتر لتسجيل الحجز والاختبارات ومتابعة أولياء الأمور.",
            "توظيف مساعدين أكفاء وإشراف الشجرة الكبرى على بذور جديدة من المعلمين المبتدئين.",
            "استخدام لوحة تحكم الإدارة الشاملة (الأدمن) لتتبع مستويات الفصول ومقارنة إنتاجية المجموعات بدقة."
          ],
          milestoneCheck: "تحقيق الريادة السنترية الكاملة والوصول إلى 2000 ورقة (طالب) نشطة تحت مظلة الشجرة وإطلاق الجنينة الصغيرة."
        }
      ],
      ultimateAdvice: "المعلم الحقيقي هو بستاني يزرع المعرفة ويرعى العقول. رحلتك من بذرة إلى شجرة وجنينة تتطلب صبراً، وريّاً مستمراً بالمعرفة والتكنولوجيا. استخدم لوحة إحصائيات الأدمن لمراقبة نمو أوراقك دائماً، وحافظ على حيوية التربة التعليمية بالابتكار والتشجيع المستمر."
    });
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* Top Header */}
      <div className="border-b border-earth-200 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-forest-700">رسم المستقبل والتطور المهني للمعلم</h2>
          <p className="text-sm text-forest-500 mt-1">خطط لمستقبلك كمعلم أو مدير مركز، حدد أهدافك والجدول الزمني وسيقوم الذكاء الاصطناعي ببناء خارطة طريق احترافية تضمن تميزك.</p>
        </div>
        <button
          onClick={loadPreseededRoadmap}
          className="text-xs bg-earth-100 hover:bg-earth-200 text-earth-800 font-semibold px-4 py-2 rounded-xl transition duration-200"
        >
          تحميل خارطة طريق نموذجية جاهزة
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* User Configuration Inputs */}
        <div className="lg:col-span-1 bg-white border border-earth-200 p-6 rounded-2xl shadow-sm h-fit space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-earth-100 text-forest-700">
            <Compass size={18} />
            <h3 className="font-bold">أبعاد مسيرتك المهنية</h3>
          </div>

          <form onSubmit={handleGenerateRoadmap} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-forest-600 mb-1.5">مستواك وخبرتك الحالية في التدريس والتقنية</label>
              <textarea
                value={currentLevel}
                onChange={(e) => setCurrentLevel(e.target.value)}
                placeholder="مثال: معلم مدرسة حكومية ذو خبرة 5 سنوات في الرياضيات، ولكن استخدامي للتكنولوجيا بسيط جداً..."
                className="w-full text-xs bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-4 py-2.5 text-forest-700 h-20 resize-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-600 mb-1.5">المادة الدراسية أو التخصص</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="مثال: اللغة الإنجليزية للثانوية العامة"
                className="w-full text-xs bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-4 py-2.5 text-forest-700"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-600 mb-1.5">المهارات والشهادات المتوفرة لديك حالياً</label>
              <textarea
                value={currentSkills}
                onChange={(e) => setCurrentSkills(e.target.value)}
                placeholder="مثال: شهادة تربوية، معرفة ممتازة بالشرح، التعامل العادي مع لابتوب ووورد."
                className="w-full text-xs bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-4 py-2.5 text-forest-700 h-16 resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-600 mb-1.5">الهدف الكبير الذي تطمح للوصول إليه مستقبلاً</label>
              <textarea
                value={targetGoal}
                onChange={(e) => setTargetGoal(e.target.value)}
                placeholder="مثال: امتلاك منصة تعليمية باسمي تحوي 5000 طالب مسجل، وتأسيس سنتر فيزياء بأعلى تقنيات الحضور المدمج."
                className="w-full text-xs bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-4 py-2.5 text-forest-700 h-20 resize-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-600 mb-1.5">الفترة الزمنية المستهدفة للوصول (بالسنوات)</label>
              <select
                value={timelineYears}
                onChange={(e) => setTimelineYears(e.target.value)}
                className="w-full text-xs bg-earth-50 border border-earth-200 focus:border-forest-500 focus:outline-none rounded-xl px-3 py-2.5 text-forest-700 font-medium"
              >
                <option value="1">سنة واحدة (1 Year) - خطة تسريع مكثفة</option>
                <option value="2">سنتان (2 Years) - خطة توازن وتدرج</option>
                <option value="3">3 سنوات (3 Years) - خطة استراتيجية شاملة</option>
                <option value="5">5 سنوات (5 Years) - خطة قيادة وبناء مؤسسي</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-forest-500 hover:bg-forest-600 disabled:bg-forest-300 text-white font-bold py-3 rounded-xl transition duration-200 text-sm shadow-sm"
            >
              <Sparkles size={16} />
              <span>{loading ? "جاري التخطيط ورسم المستقبل..." : "ابني خارطة طريقي الآن"}</span>
            </button>
          </form>
        </div>

        {/* Roadmap Display Area */}
        <div className="lg:col-span-2 space-y-6">
          {error && (
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-amber-800 flex items-center gap-3 text-xs leading-relaxed">
              <AlertCircle size={18} className="text-amber-600 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {roadmap ? (
            <div className="space-y-6">
              
              {/* Timeline Overview Card */}
              <div className="bg-forest-50 border border-forest-100 p-6 rounded-2xl shadow-sm space-y-3">
                <div className="flex items-center gap-2.5 text-forest-700">
                  <Star size={20} className="text-yellow-600 fill-yellow-500" />
                  <h4 className="text-base font-bold">ملخص رحلتك نحو الريادة المهنية</h4>
                </div>
                <p className="text-xs text-forest-600 leading-relaxed font-medium">
                  {roadmap.timelineOverview}
                </p>
                <div className="inline-block bg-white text-forest-700 text-xs px-3 py-1.5 rounded-lg border border-forest-100 font-semibold">
                  المدة المتوقعة الكلية للوصول: <strong className="text-earth-600">{roadmap.timeframeNeeded}</strong>
                </div>
              </div>

              {/* Phases Timeline Grid */}
              <div className="relative border-r-2 border-forest-200 mr-4 pr-6 space-y-8">
                {roadmap.phases.map((phase, index) => (
                  <div key={index} className="relative space-y-3 animate-fade-in">
                    
                    {/* Bullet indicator with number */}
                    <span className="absolute -right-[35px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-forest-500 text-white font-bold text-xs ring-4 ring-earth-50">
                      {index + 1}
                    </span>

                    <div className="bg-white border border-earth-200 p-5 rounded-2xl shadow-xs hover:border-forest-200 transition-all">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-earth-100">
                        <h5 className="font-bold text-sm text-forest-700">{phase.phaseTitle}</h5>
                        <span className="text-[11px] font-semibold bg-earth-100 text-earth-800 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <Calendar size={12} />
                          <span>{phase.duration}</span>
                        </span>
                      </div>

                      {/* Skills and Certs lists */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 text-xs">
                        <div className="space-y-1.5 bg-earth-50/50 p-3 rounded-xl border border-earth-100">
                          <span className="block font-bold text-forest-600">مهارات ستحتاجها وتطورها:</span>
                          <ul className="list-disc pr-4 space-y-1 text-forest-500">
                            {phase.requiredSkills.map((sk, sidx) => (
                              <li key={sidx}>{sk}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="space-y-1.5 bg-forest-50/30 p-3 rounded-xl border border-forest-100/50">
                          <span className="block font-bold text-earth-700">الشهادات والاعتمادات المقترحة:</span>
                          <ul className="list-disc pr-4 space-y-1 text-earth-600">
                            {phase.recommendedCertifications.map((cert, cidx) => (
                              <li key={cidx} className="flex items-center gap-1">
                                <Award size={12} className="text-yellow-600" />
                                <span>{cert}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Action Steps */}
                      <div className="pt-3 space-y-2">
                        <span className="block text-xs font-bold text-forest-700">الخطوات العملية الفورية:</span>
                        <div className="space-y-1.5">
                          {phase.actionSteps.map((step, sidx) => (
                            <div key={sidx} className="flex gap-2 text-xs text-forest-600">
                              <span className="text-forest-400 font-bold font-mono">{sidx + 1}.</span>
                              <p className="leading-relaxed">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Milestone check */}
                      <div className="mt-4 pt-3 border-t border-earth-100 bg-emerald-50/30 p-3 rounded-xl flex items-start gap-2 text-xs">
                        <CheckCircle size={14} className="text-forest-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <strong className="text-forest-700">مؤشر النجاح واجتياز المرحلة:</strong>
                          <p className="text-forest-600 mt-0.5">{phase.milestoneCheck}</p>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>

              {/* Ultimate Inspiring Advice */}
              <div className="bg-earth-800 text-white p-6 rounded-2xl shadow-md border border-earth-700 space-y-3">
                <h5 className="font-bold text-sm text-earth-100 flex items-center gap-2">
                  <Compass size={16} className="text-earth-200" />
                  <span>توجيه ذهبي مستمر</span>
                </h5>
                <p className="text-xs text-earth-100 leading-relaxed">
                  {roadmap.ultimateAdvice}
                </p>
              </div>

            </div>
          ) : (
            <div className="bg-white border border-earth-200 p-12 rounded-2xl text-center space-y-4 shadow-sm flex flex-col items-center justify-center">
              <Compass size={48} className="text-forest-200" />
              <h3 className="text-base font-bold text-forest-700">خارطة طريق مهنية وتطور مستقبلي فوري</h3>
              <p className="text-xs text-forest-500 max-w-sm">
                صمم مستقبلك المهني. أدخل أهدافك ومستواك الحالي وسيقوم نموذج Gemini الفائق بصياغة مراحل تفصيلية مخصصة لتمكينك كمعلم رائد ومواكب لأحدث تقنيات التعليم الحديث.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
