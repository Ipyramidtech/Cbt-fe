export interface ExamOption {
  id: string;
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  text: string;
}

export interface ExamQuestion {
  id: string;
  questionNumber: number;
  content: string;
  options: ExamOption[];
  subject: string;
  points: number;
  imageUrl?: string;
}

export type SyncStatus = 'synced' | 'syncing' | 'offline_queued' | 'error';

export interface AnswerPayload {
  questionId: string;
  selectedOptionId: string | null;
  timestamp: number;
}

export interface ExamSessionState {
  examId: string;
  examTitle: string;
  subject: string;
  candidateName: string;
  registrationNumber: string;
  totalDurationSeconds: number;
  startTime: number;
  questions: ExamQuestion[];
  answers: Record<string, string>; // questionId -> selectedOptionId
  flaggedQuestionIds: string[];
  currentQuestionIndex: number;
  syncStatus: SyncStatus;
  pendingSyncQueue: AnswerPayload[];
  isSubmitted: boolean;
}
