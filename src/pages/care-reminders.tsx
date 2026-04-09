import { useEffect, useState } from "react";
import { getReminders, getPlants, addReminder, completeReminder, deleteReminder, REMINDER_ICONS, REMINDER_TYPES, type Reminder, type Plant } from "@/src/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Badge } from "@/src/components/ui/badge";
import { Plus, CheckCircle, Trash2, BellRing } from "lucide-react";

export default function CareRemindersPage() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [plants, setPlants] = useState<Plant[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    type: "watering" as Reminder["type"],
    plantId: "",
    dueDate: new Date().toISOString().slice(0, 10),
    notes: "",
  });

  function reload() {
    setReminders(getReminders());
    setPlants(getPlants());
  }

  useEffect(() => { reload(); }, []);

  function set(field: string, value: any) { setForm(f => ({ ...f, [field]: value })); }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.dueDate) return;
    addReminder({
      type: form.type,
      plantId: form.plantId || null,
      dueDate: form.dueDate,
      notes: form.notes.trim(),
    });
    setForm({ type: "watering", plantId: "", dueDate: new Date().toISOString().slice(0, 10), notes: "" });
    setShowForm(false);
    reload();
  }

  function handleComplete(id: string) { completeReminder(id); reload(); }
  function handleDelete(id: string) { deleteReminder(id); reload(); }

  const today = new Date().toISOString().slice(0, 10);
  const active = reminders.filter(r => !r.completed).sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const done = reminders.filter(r => r.completed).reverse().slice(0, 10);
  const overdue = active.filter(r => r.dueDate < today);
  const upcoming = active.filter(r => r.dueDate >= today);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Care Reminders</h1>
          <p className="text-slate-500 text-sm">{active.length} active reminder{active.length !== 1 ? "s" : ""}</p>
        </div>
        <Button onClick={() => setShowForm(v => !v)} className="gap-2">
          <Plus size={16} /> {showForm ? "Cancel" : "Add Reminder"}
        </Button>
      </div>

      {/* Add form */}
      {showForm && (
        <Card>
          <CardHeader className="pb-3"><CardTitle className="text-sm flex items-center gap-2"><BellRing size={14}/>New Reminder</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">Care Type</label>
                  <select value={form.type} onChange={e => set("type", e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] bg-[var(--color-background)]">
                    {REMINDER_TYPES.map(t => (
                      <option key={t} value={t}>{REMINDER_ICONS[t]} {t.charAt(0).toUpperCase() + t.slice(1)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">For Plant</label>
                  <select value={form.plantId} onChange={e => set("plantId", e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] bg-[var(--color-background)]">
                    <option value="">All plants / General</option>
                    {plants.map(p => <option key={p.id} value={p.id}>{p.imageEmoji} {p.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">Due Date *</label>
                  <Input type="date" value={form.dueDate} onChange={e => set("dueDate", e.target.value)} required />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">Notes</label>
                  <Input value={form.notes} onChange={e => set("notes", e.target.value)} placeholder="Optional note…" />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="button" variant="outline" className="flex-1" onClick={() => setShowForm(false)}>Cancel</Button>
                <Button type="submit" className="flex-1 gap-2"><BellRing size={14}/> Add Reminder</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Overdue */}
      {overdue.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-red-600 uppercase tracking-wide mb-3 flex items-center gap-2">
            ⚠️ Overdue ({overdue.length})
          </h2>
          <div className="space-y-2">
            {overdue.map(r => <ReminderRow key={r.id} r={r} plants={plants} today={today} onComplete={handleComplete} onDelete={handleDelete} />)}
          </div>
        </div>
      )}

      {/* Upcoming */}
      {upcoming.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">
            Upcoming ({upcoming.length})
          </h2>
          <div className="space-y-2">
            {upcoming.map(r => <ReminderRow key={r.id} r={r} plants={plants} today={today} onComplete={handleComplete} onDelete={handleDelete} />)}
          </div>
        </div>
      )}

      {/* Empty */}
      {active.length === 0 && (
        <div className="text-center py-20">
          <BellRing size={48} className="text-slate-200 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-slate-700 mb-2">No reminders yet</h2>
          <p className="text-slate-500 text-sm mb-6">Set reminders to keep your plants on a care schedule.</p>
          <Button onClick={() => setShowForm(true)} className="gap-2"><Plus size={16}/> Add First Reminder</Button>
        </div>
      )}

      {/* Completed */}
      {done.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-3">Completed (recent)</h2>
          <div className="space-y-2 opacity-50">
            {done.map(r => <ReminderRow key={r.id} r={r} plants={plants} today={today} onComplete={handleComplete} onDelete={handleDelete} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function ReminderRow({ r, plants, today, onComplete, onDelete }: {
  r: Reminder; plants: Plant[]; today: string;
  onComplete: (id: string) => void; onDelete: (id: string) => void;
}) {
  const plant = plants.find(p => p.id === r.plantId);
  const isOverdue = !r.completed && r.dueDate < today;
  const isDueToday = !r.completed && r.dueDate === today;

  return (
    <div className={`flex items-center gap-3 p-4 rounded-2xl border transition-colors
      ${isOverdue ? "border-red-200 bg-red-50" : isDueToday ? "border-yellow-200 bg-yellow-50" : "border-slate-100 bg-white"}`}>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0
        ${isOverdue ? "bg-red-100" : isDueToday ? "bg-yellow-100" : "bg-slate-100"}`}>
        {REMINDER_ICONS[r.type]}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="text-sm font-semibold text-slate-900 capitalize">{r.type}</p>
          {plant && (
            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
              {plant.imageEmoji} {plant.name}
            </span>
          )}
          {isOverdue && <Badge variant="critical">Overdue</Badge>}
          {isDueToday && <Badge variant="warning">Due Today</Badge>}
          {r.completed && <Badge variant="success">Done ✓</Badge>}
        </div>
        <p className="text-xs text-slate-500 mt-0.5">
          {r.dueDate}{r.notes ? ` · ${r.notes}` : ""}
        </p>
      </div>
      {!r.completed && (
        <div className="flex gap-1 flex-shrink-0">
          <Button size="sm" variant="outline" onClick={() => onComplete(r.id)} className="gap-1 text-green-600 border-green-200 hover:bg-green-50">
            <CheckCircle size={14}/> Done
          </Button>
          <Button size="sm" variant="ghost" onClick={() => onDelete(r.id)} className="text-slate-400 hover:text-red-500">
            <Trash2 size={14}/>
          </Button>
        </div>
      )}
      {r.completed && (
        <Button size="sm" variant="ghost" onClick={() => onDelete(r.id)} className="text-slate-300 hover:text-red-400 flex-shrink-0">
          <Trash2 size={14}/>
        </Button>
      )}
    </div>
  );
}
