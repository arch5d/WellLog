import { HealthData, MedicationLog, MealLog, SleepLog, UserProfile } from '@/types/health';

const STORAGE_KEY = 'health_tracker_data';

const getInitialData = (): HealthData => ({
  profile: null,
  medications: [],
  meals: [],
  sleep: [],
});

export const storage = {
  getData: (): HealthData => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : getInitialData();
    } catch {
      return getInitialData();
    }
  },

  saveData: (data: HealthData): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },

  saveProfile: (profile: UserProfile): void => {
    const data = storage.getData();
    data.profile = profile;
    storage.saveData(data);
  },

  addMedication: (medication: Omit<MedicationLog, 'id' | 'timestamp'>): void => {
    const data = storage.getData();
    const newMedication: MedicationLog = {
      ...medication,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };
    data.medications.push(newMedication);
    storage.saveData(data);
  },

  addMeal: (meal: Omit<MealLog, 'id' | 'timestamp'>): void => {
    const data = storage.getData();
    const newMeal: MealLog = {
      ...meal,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };
    data.meals.push(newMeal);
    storage.saveData(data);
  },

  addSleep: (sleep: Omit<SleepLog, 'id' | 'timestamp'>): void => {
    const data = storage.getData();
    const newSleep: SleepLog = {
      ...sleep,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };
    data.sleep.push(newSleep);
    storage.saveData(data);
  },

  clearAll: (): void => {
    localStorage.removeItem(STORAGE_KEY);
  },

  getRecentLogs: (limit = 10): Array<MedicationLog | MealLog | SleepLog> => {
    const data = storage.getData();
    const allLogs = [
      ...data.medications,
      ...data.meals,
      ...data.sleep,
    ];
    return allLogs
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, limit);
  },
};