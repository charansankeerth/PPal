// ─── PlantPal Store ───────────────────────────────────────────────────────────
// All data lives in localStorage. No backend needed.
// Import these helpers in any page component.

export interface Plant {
  id: string;
  name: string;
  species: string;
  nickname: string;
  location: string;
  light: string;
  waterFreqDays: number;
  lastWatered: string | null; // ISO date string
  healthStatus: "healthy" | "needs_attention" | "critical";
  notes: string;
  imageEmoji: string;
  addedAt: string; // ISO
}

export interface Reminder {
  id: string;
  plantId: string | null;
  type: "watering" | "fertilizing" | "repotting" | "pruning" | "misting" | "other";
  dueDate: string; // YYYY-MM-DD
  notes: string;
  completed: boolean;
  createdAt: string;
}

export interface ChatMessage {
  role: "user" | "model";
  text: string;
  ts: number;
}

// ── Plants ────────────────────────────────────────────────────────────────────
const PLANTS_KEY = "pp_plants";

export function getPlants(): Plant[] {
  try { return JSON.parse(localStorage.getItem(PLANTS_KEY) || "[]"); }
  catch { return []; }
}

export function savePlants(plants: Plant[]) {
  localStorage.setItem(PLANTS_KEY, JSON.stringify(plants));
}

export function addPlant(data: Omit<Plant, "id" | "addedAt">): Plant {
  const plant: Plant = { ...data, id: crypto.randomUUID(), addedAt: new Date().toISOString() };
  savePlants([...getPlants(), plant]);
  return plant;
}

export function updatePlant(id: string, data: Partial<Plant>) {
  savePlants(getPlants().map(p => p.id === id ? { ...p, ...data } : p));
}

export function deletePlant(id: string) {
  savePlants(getPlants().filter(p => p.id !== id));
}

export function getPlant(id: string): Plant | undefined {
  return getPlants().find(p => p.id === id);
}

// ── Reminders ─────────────────────────────────────────────────────────────────
const REMINDERS_KEY = "pp_reminders";

export function getReminders(): Reminder[] {
  try { return JSON.parse(localStorage.getItem(REMINDERS_KEY) || "[]"); }
  catch { return []; }
}

export function saveReminders(reminders: Reminder[]) {
  localStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
}

export function addReminder(data: Omit<Reminder, "id" | "createdAt" | "completed">): Reminder {
  const r: Reminder = { ...data, id: crypto.randomUUID(), completed: false, createdAt: new Date().toISOString() };
  saveReminders([...getReminders(), r]);
  return r;
}

export function completeReminder(id: string) {
  saveReminders(getReminders().map(r => r.id === id ? { ...r, completed: true } : r));
}

export function deleteReminder(id: string) {
  saveReminders(getReminders().filter(r => r.id !== id));
}

// ── Chat History ──────────────────────────────────────────────────────────────
const CHAT_KEY = "pp_chat";

export function getChatHistory(): ChatMessage[] {
  try { return JSON.parse(localStorage.getItem(CHAT_KEY) || "[]"); }
  catch { return []; }
}

export function saveChatHistory(msgs: ChatMessage[]) {
  localStorage.setItem(CHAT_KEY, JSON.stringify(msgs.slice(-60)));
}

export function clearChatHistory() {
  localStorage.removeItem(CHAT_KEY);
}

// ── Helpers ───────────────────────────────────────────────────────────────────
export function daysSince(iso: string | null): number | null {
  if (!iso) return null;
  return Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function healthLabel(status: Plant["healthStatus"]) {
  return { healthy: "Healthy", needs_attention: "Needs Attention", critical: "Critical" }[status];
}

export function healthVariant(status: Plant["healthStatus"]): "success" | "warning" | "critical" {
  return { healthy: "success", needs_attention: "warning", critical: "critical" }[status] as any;
}

export const PLANT_EMOJIS = ["🌿","🌱","🌵","🌴","🌳","🌲","🍀","🌾","🌺","🌸","🌻","🌹","🪴","🎋","🎍","🍃","🌾","🌼"];
export const REMINDER_TYPES = ["watering","fertilizing","repotting","pruning","misting","other"] as const;
export const REMINDER_ICONS: Record<string, string> = {
  watering: "💧", fertilizing: "🌱", repotting: "🪴", pruning: "✂️", misting: "💦", other: "📝"
};
