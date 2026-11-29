export type DivisionId =
  | "safety-deck"
  | "housekeeping"
  | "galley-culinary"
  | "fb-service"
  | "guest-service";

export type AppSection = "home" | "divisions" | "ai-studio" | "glossary";

export interface SopStep {
  id: string;
  label: string;
  detail: string;
}

export interface SopModule {
  id: string;
  code: string;
  title: string;
  durationMinutes: number;
  standardRef: string;
  summary: string;
  criticalMetricLabel: string;
  criticalMetricValue: string;
  steps: SopStep[];
  doList: string[];
  dontList: string[];
  keyPhrases: {
    english: string;
    indonesian: string;
  }[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RoleplayScenario {
  id: string;
  title: string;
  mode: "operational" | "interview";
  context: string;
  openingPrompt: string;
}

export interface CruiseDivision {
  id: DivisionId;
  code: string;
  title: string;
  subtitle: string;
  imagePath: string;
  imageAlt: string;
  roles: string[];
  keyStandards: string[];
  overview: string;
  modules: SopModule[];
  quiz: QuizQuestion[];
  scenarios: RoleplayScenario[];
  starterQuestions: string[];
}

export interface GlossaryItem {
  id: string;
  term: string;
  division: DivisionId | "general";
  divisionLabel: string;
  category: "Operasional" | "Keselamatan" | "Sanitasi" | "Administrasi";
  definition: string;
  usageExample: string;
}

export interface EmergencyCodeItem {
  code: string;
  meaning: string;
  alarmOrBroadcast: string;
  immediateAction: string;
}

export interface RoleplayEvaluation {
  counterpartReply: string;
  readinessLevel: string;
  scorePercent: number;
  strengths: string[];
  improvements: string[];
  recommendedPhrase: string;
}

export interface MentorChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
