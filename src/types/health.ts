export interface UserProfile {
  name: string;
  age: number;
  notes: string;
}

export interface MedicationLog {
  id: string;
  name: string;
  dose: string;
  time: string;
  notes: string;
  timestamp: number;
}

export interface MealLog {
  id: string;
  time: string;
  items: string;
  calories: number;
  timestamp: number;
}

export interface SleepLog {
  id: string;
  bedtime: string;
  wakeTime: string;
  quality: 'poor' | 'fair' | 'good' | 'excellent';
  timestamp: number;
}

export type HealthLog = MedicationLog | MealLog | SleepLog;

export interface HealthData {
  profile: UserProfile | null;
  medications: MedicationLog[];
  meals: MealLog[];
  sleep: SleepLog[];
}