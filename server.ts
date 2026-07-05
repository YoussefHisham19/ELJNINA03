import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables in development
dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini client to prevent startup crashes if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set. Please set it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// ---------------------------------------------------------
// Mock Data for Centralized Class Management & Analytics
// ---------------------------------------------------------
const INITIAL_CLASSES = [
  {
    id: "class-1",
    name: "Grade 10 Math (أولى ثانوي رياضيات)",
    subject: "Math",
    grade: "Grade 10",
    performanceAvg: 84,
    attendanceAvg: 92,
    studentCount: 28,
    schedule: "Sun, Tue 4:00 PM - 6:00 PM",
    students: [
      { id: "s101", name: "Ahmed Salem (أحمد سالم)", grades: [85, 90, 88, 92], attendance: 95, lastActive: "Today", engagement: "High" },
      { id: "s102", name: "Sara Mahmoud (سارة محمود)", grades: [70, 72, 68, 75], attendance: 85, lastActive: "Yesterday", engagement: "Medium" },
      { id: "s103", name: "Youssef Ali (يوسف علي)", grades: [95, 98, 96, 100], attendance: 100, lastActive: "Today", engagement: "High" },
      { id: "s104", name: "Nour El-Din (نور الدين)", grades: [55, 60, 58, 62], attendance: 78, lastActive: "3 days ago", engagement: "Low" },
      { id: "s105", name: "Mariam Hassan (مريم حسن)", grades: [80, 82, 85, 84], attendance: 90, lastActive: "Today", engagement: "High" },
      { id: "s106", name: "Omar Sherif (عمر شريف)", grades: [75, 78, 74, 76], attendance: 88, lastActive: "Yesterday", engagement: "Medium" },
      { id: "s107", name: "Fatima Khalid (فاطمة خالد)", grades: [90, 92, 89, 91], attendance: 96, lastActive: "Today", engagement: "High" },
    ]
  },
  {
    id: "class-2",
    name: "Grade 11 Physics (ثانية ثانوي فيزياء)",
    subject: "Physics",
    grade: "Grade 11",
    performanceAvg: 76,
    attendanceAvg: 88,
    studentCount: 35,
    schedule: "Mon, Wed 6:00 PM - 8:00 PM",
    students: [
      { id: "s201", name: "Ziad Amr (زياد عمرو)", grades: [78, 80, 82, 75], attendance: 90, lastActive: "Today", engagement: "High" },
      { id: "s202", name: "Laila Hany (ليلى هاني)", grades: [88, 91, 89, 93], attendance: 94, lastActive: "Today", engagement: "High" },
      { id: "s203", name: "Karim Wael (كريم وائل)", grades: [45, 52, 50, 48], attendance: 70, lastActive: "4 days ago", engagement: "Low" },
      { id: "s204", name: "Farida Ahmed (فريدة أحمد)", grades: [82, 85, 80, 84], attendance: 88, lastActive: "Yesterday", engagement: "Medium" },
      { id: "s205", name: "Mostafa Mahmoud (مصطفى محمود)", grades: [68, 70, 72, 65], attendance: 82, lastActive: "Yesterday", engagement: "Medium" },
    ]
  },
  {
    id: "class-3",
    name: "Grade 12 Computer Science (ثالثة ثانوي حاسب آلي)",
    subject: "Computer Science",
    grade: "Grade 12",
    performanceAvg: 89,
    attendanceAvg: 95,
    studentCount: 22,
    schedule: "Thu 5:00 PM - 8:00 PM",
    students: [
      { id: "s301", name: "Ali Reda (علي رضا)", grades: [92, 95, 94, 96], attendance: 98, lastActive: "Today", engagement: "High" },
      { id: "s302", name: "Maya Tarek (مايا طارق)", grades: [85, 88, 87, 89], attendance: 96, lastActive: "Today", engagement: "High" },
      { id: "s303", name: "Hassan Aly (حسن علي)", grades: [80, 82, 81, 85], attendance: 92, lastActive: "Yesterday", engagement: "Medium" },
      { id: "s304", name: "Salma Hisham (سلمى هشام)", grades: [98, 99, 100, 97], attendance: 100, lastActive: "Today", engagement: "High" },
      { id: "s305", name: "Ibrahim Adel (إبراهيم عادل)", grades: [60, 62, 58, 65], attendance: 80, lastActive: "2 days ago", engagement: "Medium" },
    ]
  }
];

// Memory state to hold dynamic classroom additions/edits during session
let currentClassesState = [...INITIAL_CLASSES];

// ---------------------------------------------------------
// Express Routes - Class Analytics & Management
// ---------------------------------------------------------
app.get("/api/classes", (req, res) => {
  res.json({ success: true, classes: currentClassesState });
});

app.post("/api/classes", (req, res) => {
  const { name, subject, grade, schedule, studentCount } = req.body;
  if (!name || !subject || !grade) {
    return res.status(400).json({ success: false, error: "Missing required class fields." });
  }

  const newClass = {
    id: `class-${Date.now()}`,
    name,
    subject,
    grade,
    performanceAvg: 80, // Default average
    attendanceAvg: 90,  // Default attendance
    studentCount: parseInt(studentCount, 10) || 0,
    schedule: schedule || "TBD",
    students: [
      { id: `s-${Date.now()}-1`, name: "Sample Student A", grades: [80, 85], attendance: 92, lastActive: "Today", engagement: "High" },
      { id: `s-${Date.now()}-2`, name: "Sample Student B", grades: [75, 78], attendance: 88, lastActive: "Yesterday", engagement: "Medium" }
    ]
  };

  currentClassesState.push(newClass);
  res.json({ success: true, class: newClass });
});

app.post("/api/classes/:classId/students", (req, res) => {
  const { classId } = req.params;
  const { name, initialGrade, attendance, engagement } = req.body;
  
  if (!name) {
    return res.status(400).json({ success: false, error: "Student name is required." });
  }

  const cls = currentClassesState.find(c => c.id === classId);
  if (!cls) {
    return res.status(404).json({ success: false, error: "Class not found." });
  }

  const gradeVal = parseFloat(initialGrade) || 80;
  const attVal = parseFloat(attendance) || 90;
  const newStudent = {
    id: `s-${Date.now()}`,
    name,
    grades: [gradeVal],
    attendance: attVal,
    lastActive: "Today",
    engagement: engagement || "High"
  };

  cls.students.push(newStudent);
  cls.studentCount = cls.students.length;
  
  // Re-calculate class averages
  const totalPerformance = cls.students.reduce((acc, st) => {
    const avg = st.grades.reduce((sum, g) => sum + g, 0) / st.grades.length;
    return acc + avg;
  }, 0);
  cls.performanceAvg = Math.round(totalPerformance / cls.students.length);
  
  const totalAttendance = cls.students.reduce((acc, st) => acc + st.attendance, 0);
  cls.attendanceAvg = Math.round(totalAttendance / cls.students.length);

  res.json({ success: true, student: newStudent, updatedClass: cls });
});

// Delete student
app.delete("/api/classes/:classId/students/:studentId", (req, res) => {
  const { classId, studentId } = req.params;
  const cls = currentClassesState.find(c => c.id === classId);
  if (!cls) {
    return res.status(404).json({ success: false, error: "Class not found." });
  }

  cls.students = cls.students.filter(st => st.id !== studentId);
  cls.studentCount = cls.students.length;

  if (cls.students.length > 0) {
    const totalPerformance = cls.students.reduce((acc, st) => {
      const avg = st.grades.reduce((sum, g) => sum + g, 0) / st.grades.length;
      return acc + avg;
    }, 0);
    cls.performanceAvg = Math.round(totalPerformance / cls.students.length);
    
    const totalAttendance = cls.students.reduce((acc, st) => acc + st.attendance, 0);
    cls.attendanceAvg = Math.round(totalAttendance / cls.students.length);
  } else {
    cls.performanceAvg = 0;
    cls.attendanceAvg = 0;
  }

  res.json({ success: true, updatedClass: cls });
});

// Update student grade
app.post("/api/classes/:classId/students/:studentId/grades", (req, res) => {
  const { classId, studentId } = req.params;
  const { grade } = req.body;
  
  const cls = currentClassesState.find(c => c.id === classId);
  if (!cls) return res.status(404).json({ success: false, error: "Class not found." });

  const student = cls.students.find(st => st.id === studentId);
  if (!student) return res.status(404).json({ success: false, error: "Student not found." });

  const gradeVal = parseFloat(grade);
  if (isNaN(gradeVal)) return res.status(400).json({ success: false, error: "Invalid grade value" });

  student.grades.push(gradeVal);
  student.lastActive = "Today";

  // Re-calculate averages
  const totalPerformance = cls.students.reduce((acc, st) => {
    const avg = st.grades.reduce((sum, g) => sum + g, 0) / st.grades.length;
    return acc + avg;
  }, 0);
  cls.performanceAvg = Math.round(totalPerformance / cls.students.length);

  res.json({ success: true, student, updatedClass: cls });
});


// ---------------------------------------------------------
// Express Routes - Gemini Device Hardware Recommendation
// ---------------------------------------------------------
app.post("/api/recommend-devices", async (req, res) => {
  const { studentCount, teachingStyle, baseBudget, centerType, customNeeds } = req.body;
  
  if (!studentCount || !teachingStyle || !baseBudget) {
    return res.status(400).json({ success: false, error: "Missing parameters for device recommendation." });
  }

  try {
    const ai = getGeminiClient();
    const prompt = `You are an expert EdTech Product Engineer, Classroom Designer, and agricultural metaphor enthusiast. 
Our platform is called "الجنينة" (The Garden) with the following beautiful metaphors:
- الطالب = ورقة شجر (Leaf)
- المدرس الجديد = بذرة (Seed)
- المدرس النشط / المدرس الذي يبدأ بالعمل = شتلة أو شجرة صغيرة في منطقته (Sapling / Small tree)
- السنتر التعليمي = شجرة (Tree)
- المدرسة = جنينة صغيرة (Small Garden)

Generate a comprehensive hardware/device recommendations plan in Arabic with standard English terms where appropriate. Incorporate these beautiful metaphors playfully and elegantly into your summary and educational value texts.
It must fit the following specifications:
- Center/Institution Type: ${centerType || "General Educational Center"}
- Student Count per Class: ${studentCount} students
- Primary Teaching Style: ${teachingStyle} (e.g. Hybrid, Traditional Physical, fully Online)
- Total Budget Allocation: ${baseBudget} Egyptian Pounds (EGP) or local currency.
- Custom Requirements: ${customNeeds || "None"}

You must return a valid JSON response matching exactly this schema:
{
  "currency": "EGP",
  "budgetEfficiencySummary": "A detailed analysis of how well this budget fits the needs, using the agricultural metaphors elegantly (detailed text in Arabic).",
  "recommendations": [
    {
      "category": "e.g. Interactive Screen, Laptop, Projector, Sound System, Router, etc. (in Arabic & English)",
      "itemName": "Specific model or recommended class of hardware",
      "quantity": 1,
      "estimatedUnitPrice": 15000,
      "importance": "Crucial / High / Medium / Optional (in Arabic)",
      "technicalSpecifications": "Detailed specs like Core i5, 16GB RAM, 75 Inch 4K, 3000 lumens, etc.",
      "educationalValue": "Why the teacher or center needs this, integrating the metaphor (e.g., 'لرعاية أوراق الشجر' or 'لتغذية جذور المعلم الشتلة') in Arabic"
    }
  ],
  "setupGuide": "Step-by-step setup guide for the center or garden in Arabic, including optimization tips for classroom size.",
  "costSavingsTips": "Tips in Arabic to save money or purchase in bulk/phases."
}

Ensure the estimated total price (unit * quantity) for all recommendations respects the specified budget limits as closely as possible (do not exceed it, but try to fully utilize it with optimal quality). Do not include any markdown formatting wrappers outside of the JSON text itself, just return raw JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            currency: { type: Type.STRING },
            budgetEfficiencySummary: { type: Type.STRING },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  itemName: { type: Type.STRING },
                  quantity: { type: Type.INTEGER },
                  estimatedUnitPrice: { type: Type.NUMBER },
                  importance: { type: Type.STRING },
                  technicalSpecifications: { type: Type.STRING },
                  educationalValue: { type: Type.STRING },
                },
                required: ["category", "itemName", "quantity", "estimatedUnitPrice", "importance", "technicalSpecifications", "educationalValue"]
              }
            },
            setupGuide: { type: Type.STRING },
            costSavingsTips: { type: Type.STRING }
          },
          required: ["currency", "budgetEfficiencySummary", "recommendations", "setupGuide", "costSavingsTips"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsedData });
  } catch (err: any) {
    console.error("Gemini hardware recommendation error:", err);
    res.status(500).json({ success: false, error: err.message || "Failed to generate device recommendations." });
  }
});


// ---------------------------------------------------------
// Express Routes - Gemini Future Development & Roadmap Planner
// ---------------------------------------------------------
app.post("/api/generate-roadmap", async (req, res) => {
  const { currentLevel, targetGoal, subject, timelineYears, currentSkills } = req.body;

  if (!currentLevel || !targetGoal || !subject) {
    return res.status(400).json({ success: false, error: "Missing fields for career future roadmapping." });
  }

  try {
    const ai = getGeminiClient();
    const prompt = `You are an expert career counselor for educators, EdTech specialists, and center managers.
Our platform is called "الجنينة" (The Garden) with the following beautiful metaphors:
- الطالب = ورقة شجر (Leaf)
- المدرس الجديد = بذرة (Seed)
- المدرس النشط / المدرس الذي يبدأ بالعمل = شتلة أو شجرة صغيرة في منطقته (Sapling / Small tree)
- السنتر التعليمي = شجرة (Tree)
- المدرسة = جنينة صغيرة (Small Garden)

Generate an elite, step-by-step career development future roadmap (رسم المستقبل والتطور المهني للمعلم) in Arabic. Map the phases or stages of the teacher's career growth utilizing these exact gardening/agricultural metaphors gracefully (e.g., growing from a 'Seed/بذرة' to a 'Sapling/شتلة' to a blooming 'Tree/شجرة' or 'Small Garden/جنينة صغيرة').

Inputs:
- Current Educator/Center level: ${currentLevel}
- Ultimate career goal / future target: ${targetGoal}
- Teaching Subject / Field: ${subject}
- Timeframe target: ${timelineYears || "2"} years
- Current skills already acquired: ${currentSkills || "None specified"}

You must return a valid JSON response matching exactly this schema:
{
  "timelineOverview": "A brief beautiful overview of the transition journey in Arabic, incorporating the garden metaphor.",
  "timeframeNeeded": "Expected total duration to reach the goal (e.g. 18 Months, 2 Years) in Arabic",
  "phases": [
    {
      "phaseTitle": "Phase Name incorporating agricultural/garden terms (e.g. مرحلة البذرة: التأسيس المعرفي, مرحلة الشتلة: التمكين التقني, مرحلة الشجرة: الريادة السنترية)",
      "duration": "Duration (e.g. Months 1-6)",
      "requiredSkills": ["Skill 1 (Arabic)", "Skill 2"],
      "recommendedCertifications": ["Cert 1 (e.g. MCE, Google Certified Educator)", "Cert 2"],
      "actionSteps": ["Actionable step 1", "Actionable step 2", "Actionable step 3"],
      "milestoneCheck": "A concrete milestone to evaluate success in this phase"
    }
  ],
  "ultimateAdvice": "General inspiring expert advice on staying ahead in educational centers and classroom design (in Arabic), heavily inspired by caring for the 'leaves' (students) and nurturing the 'garden' (school)."
}

Keep the instructions and roadmaps highly practical, concrete, and motivating. Use rich professional Arabic pedagogy terms. Do not include markdown formatting wrappers outside the JSON text.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            timelineOverview: { type: Type.STRING },
            timeframeNeeded: { type: Type.STRING },
            phases: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  phaseTitle: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                  recommendedCertifications: { type: Type.ARRAY, items: { type: Type.STRING } },
                  actionSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
                  milestoneCheck: { type: Type.STRING }
                },
                required: ["phaseTitle", "duration", "requiredSkills", "recommendedCertifications", "actionSteps", "milestoneCheck"]
              }
            },
            ultimateAdvice: { type: Type.STRING }
          },
          required: ["timelineOverview", "timeframeNeeded", "phases", "ultimateAdvice"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsedData });
  } catch (err: any) {
    console.error("Gemini career roadmap error:", err);
    res.status(500).json({ success: false, error: err.message || "Failed to generate professional growth roadmap." });
  }
});


// ---------------------------------------------------------
// Vite / Static Files serving integration
// ---------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Educator Dashboard Server] running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Server start failed:", err);
});
