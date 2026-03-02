export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  mission?: string;
  createdAt: Date;
}

export interface Habit {
  id: string;
  userId: string;
  name: string;
  description?: string;
  type: 'boolean' | 'number' | 'time';
  createdAt: Date;
}

export interface DailyEntry {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  wakeTime: string; // HH:MM
  mood: number; // 1-10
  energy: number; // 1-10
  notes: string;
  habitResults: Record<string, boolean | number>;
  disciplineScore: number;
  createdAt: Date;
}

export interface Todo {
  id: string;
  userId: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export interface Page {
  id: string;
  userId: string;
  title: string;
  content: string;
  createdAt: Date;
}

export interface AnalyticsData {
  date: string;
  disciplineScore: number;
  mood: number;
  energy: number;
  wakeTime: number; // in decimal hours (e.g., 6.5 = 6:30 AM)
  habitCompletion: number; // 0-100 percentage
}
