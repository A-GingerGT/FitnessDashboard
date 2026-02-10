export interface Workout {
  id: number;
  date: string;
  type: string;
  duration_minutes: number;
  calories: number | null;
  notes: string | null;
  created_at: string;
}

export interface Demographic {
  id: number;
  date: string;
  age: number;
  weight: number;
  first_name: string;
  last_name: string;
  created_at: string;
}

export interface CreateWorkoutInput {
  date: string;
  type: string;
  duration_minutes: number;
  calories?: number | null;
  notes?: string | null;
}

export interface CreateDemographicInput {
  date: string;
  age: number;
  weight: number;
  first_name: string;
  last_name: string;
}
