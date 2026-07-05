export interface Student {
  id: string;
  name: string;
  grades: number[];
  attendance: number;
  lastActive: string;
  engagement: "High" | "Medium" | "Low";
}

export interface ClassItem {
  id: string;
  name: string;
  subject: string;
  grade: string;
  performanceAvg: number;
  attendanceAvg: number;
  studentCount: number;
  schedule: string;
  students: Student[];
}

export interface HardwareItem {
  category: string;
  itemName: string;
  quantity: number;
  estimatedUnitPrice: number;
  importance: string;
  technicalSpecifications: string;
  educationalValue: string;
}

export interface HardwareRecommendationResponse {
  currency: string;
  budgetEfficiencySummary: string;
  recommendations: HardwareItem[];
  setupGuide: string;
  costSavingsTips: string;
}

export interface CareerPhase {
  phaseTitle: string;
  duration: string;
  requiredSkills: string[];
  recommendedCertifications: string[];
  actionSteps: string[];
  milestoneCheck: string;
}

export interface GrowthRoadmapResponse {
  timelineOverview: string;
  timeframeNeeded: string;
  phases: CareerPhase[];
  ultimateAdvice: string;
}
