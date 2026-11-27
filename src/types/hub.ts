export type LearningStatus = 'not-started' | 'learning' | 'completed';

export interface Chapter {
  slug: string;
  title: string;
  book: string;
  stage: string;
  stageKey: string;
  unit: string;
  summary: string;
  skills: string[];
  icon: string;
  color: string;
}

export interface ChapterProgress {
  status: LearningStatus;
  updatedAt: string;
}

export type ProgressMap = Record<string, ChapterProgress>;

export interface RecentChapter {
  slug: string;
  visitedAt: string;
}

export interface HubState {
  progress: ProgressMap;
  recent: RecentChapter[];
  lastChapter: string | null;
}

export const STORAGE_KEY = 'physics-learning-hub:v1';
