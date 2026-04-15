export type UserRole = 'student' | 'teacher';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  grade?: string;
  createdAt: number;
}

export type AssessmentLevel = 'confident' | 'normal' | 'weak';

export interface TopicAssessment {
  topicName: string;
  level: AssessmentLevel;
}

export interface StageAssessment {
  stageId: number;
  goalScore: number;
  studyTimePerDay: number; // minutes
  admissionMethod: 'graduation' | 'university';
  topicAssessments: TopicAssessment[];
  casioSkill: 'proficient' | 'basic' | 'none';
  barriers: string[];
  aiRole: string;
  testScore?: number;
}

export interface RoadmapWeek {
  weekNumber: number;
  title: string;
  topics: string[];
  focus: string;
  duration: string;
}

export interface Roadmap {
  id?: string;
  userId: string;
  stageId: number;
  weeks: RoadmapWeek[];
  assessment: StageAssessment;
  createdAt: number;
}
