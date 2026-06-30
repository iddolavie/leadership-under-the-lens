export interface ExerciseEntry {
  exerciseNum: number;
  photoUrl: string | null;
  reflectionText: string;
  aiInsight: string;
  createdDate: string;
  shareConsent: boolean;
}

const STORAGE_KEY = "leadership_lens_exercises";

export function saveExercise(entry: ExerciseEntry): void {
  const all = getAllExercises();
  const idx = all.findIndex(e => e.exerciseNum === entry.exerciseNum);
  if (idx >= 0) {
    all[idx] = entry;
  } else {
    all.push(entry);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function getExercise(num: number): ExerciseEntry | null {
  return getAllExercises().find(e => e.exerciseNum === num) ?? null;
}

export function getAllExercises(): ExerciseEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function clearAllExercises(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getParticipantName(): string {
  return localStorage.getItem("participant_name") ?? "";
}

export function saveParticipantName(name: string): void {
  localStorage.setItem("participant_name", name);
}

export function getDashboardShared(): boolean {
  return localStorage.getItem("dashboard_shared") === "true";
}

export function setDashboardShared(val: boolean): void {
  localStorage.setItem("dashboard_shared", val ? "true" : "false");
}
