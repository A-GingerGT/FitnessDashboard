import { Workout, CreateWorkoutInput, CreateDemographicInput, Demographic } from "shared";

const BASE = "/api";

// Workout API Calls
export async function getWorkouts(): Promise<Workout[]> {
  const res = await fetch(`${BASE}/workouts`);
  if (!res.ok) throw new Error("Failed to fetch workouts");
  return res.json();
}

export async function createWorkout(
  input: CreateWorkoutInput
): Promise<Workout> {
  const res = await fetch(`${BASE}/workouts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to create workout");
  return res.json();
}

export async function deleteWorkout(id: number): Promise<void> {
  const res = await fetch(`${BASE}/workouts/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete workout");
}

// Demographic API Calls
export async function getDemographics(): Promise<Demographic[]> {
  const res = await fetch(`${BASE}/demographics`);
  if (!res.ok) throw new Error("Failed to fetch demographics");
  return res.json();
}

export async function createDemographic(
  input: CreateDemographicInput
): Promise<Demographic> {
  const res = await fetch(`${BASE}/demographics`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  
  if (!res.ok) throw new Error("Failed to create demographic");
  return res.json();
}

export async function deleteDemographic(id: number): Promise<void> {
  const res = await fetch(`${BASE}/demographics/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete workout");
}
