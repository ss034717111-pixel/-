
export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  AUDIT = 'AUDIT'
}

export const DEPARTMENTS = [
  '生技課 (Production Tech)',
  '管理課 (Admin)',
  '研發部 (R&D)',
  '製造部 (Manufacturing)',
  '品保部 (QA)'
];

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface AuditResult {
  score: number;
  issues: string[];
  recommendations: string[];
  estimatedLoss: string; // New: AI estimated financial loss
  severity: 'High' | 'Medium' | 'Low'; // New: AI severity classification
  rawText: string;
}

export interface KaizenPlan {
  title: string;
  difficulty: 'High' | 'Medium' | 'Low';
  steps: string[];
  successRate: number;
  estimatedSavings: string;
  roi: string;
  co2Reduction: string;
}
