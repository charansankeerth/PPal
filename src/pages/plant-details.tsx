import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getPlant, updatePlant, deletePlant, daysSince, PLANT_EMOJIS, REMINDER_ICONS, getReminders, type Plant, type Reminder } from "@/src/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { ArrowLeft, Droplets, Pencil, Trash2, Save, X } from "lucide-react";

export default function PlantDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [plant, setPlant] = useState<Plant | null>(null);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Partial<Plant>>({});

  useEffect(() => {
    if (!id) return;
    const p = getPlant(id);
    if (!p) { navigate("/plants"); return; }
    setPlant(p);
    setForm(p);
    setReminders(getReminders().filter(r => r.plantId === id && !r.completed));
  }, [id]);

  if (!plant) return null;

  function set(field: string, value: any) { setForm(f => ({ ...f, [field]: value })); }

  function saveEdits() {
    updatePlant(plant.id, form);
    setPlant({ ...plant, ...form } as Plant);
    setEditing(false);
  }

  function handleDelete() {
    if (confirm(`Delete "${plant.name}"? This cannot be undone.`)) {
      deletePlant(plant.id);
      navigate("/plants");
    }
  }

  function markWatered() {
    const now = new Date().toISOString();
    updatePlant(plant.id, { lastWatered: now });
    setPlant(p => p ? { ...p, lastWatered: now } : p);
  }

  const d = daysSince(plant.lastWatered);
  const waterOverdue = plant.waterFreqDays && (d === null || d >= plant.waterFreqDays);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/plants"><Button variant="ghost" size="icon"><ArrowLeft size={18} /></Button></Link>
          <h1 className="text-xl font-bold text-slate-900">{plant.name}</h1>
        </div>
        <div className="flex gap-2">
          {!editing ? (
            <>
              <Button variant="outline" size="sm" className="gap-1" onClick={() => setEditing(true)}><Pencil size={14}/> Edit</Button>
              <Button variant="destructive" size="sm" className="gap-1" onClick={handleDelete}><Trash2 size={14}/></Button>
            </>
          ) : (
            <>
              <Button size="sm" className="gap-1" onClick={saveEdits}><Save size={14}/> Save</Button>
              <Button variant="outline" size="sm" onClick={() => { setEditing(false); setForm(plant); }}><X size={14}/></Button>
            </>
          )}
        </div>
      </div>

      {/* Hero card */}
      <Card>
        <CardContent className="p-0">
          <div className="h-32 bg-gradient-to-br from-green-50 to-emerald-100 rounded-t-2xl flex items-center justify-center relative">
            {editing ? (
              <div className="flex flex-wrap gap-1 p-2 justify-center">
                {PLANT_EMOJIS.map(e => (
                  <button key={e} type="button" onClick={() => set("imageEmoji", e)}
                    className={`text-lg w-8 h-8 rounded-lg flex items-center justify-center border ${form.imageEmoji === e ? "border-[var(--color-primary)] bg-white" : "border-transparent hover:bg-white/60"}`}
                  >{e}</button>
                ))}
              </div>
            ) : (
              <span className="text-6xl filter drop-shadow-sm">{plant.imageEmoji}</span>
            )}
          </div>
          <div className="p-5 flex items-start gap-4">
            <div className="flex-1 min-w-0">
              {editing ? (
                <Input value={form.name || ""} onChange={e => set("name", e.target.value)} className="text-lg font-bold mb-2" />
              ) : (
                <h2 className="text-xl font-bold text-slate-900">{plant.name}</h2>
              )}
              {editing ? (
                <Input value={form.species || ""} onChange={e => set("species", e.target.value)} placeholder="Species" className="text-sm mt-1" />
              ) : (
                <p className="text-sm text-slate-500 italic">{plant.species || "Unknown species"}</p>
              )}
            </div>
            <div className="flex flex-col items-end gap-2">
              {editing ? (
                <select value={form.healthStatus} onChange={e => set("healthStatus", e.target.value)}
                  className="text-xs border border-slate-200 rounded-lg px-2 py-1 bg-white">
                  <option value="healthy">Healthy</option>
                  <option value="needs_attention">Needs Attention</option>
                  <option value="critical">Critical</option>
                </select>
              ) : (
                <Badge variant={plant.healthStatus === "healthy" ? "success" : plant.healthStatus === "needs_attention" ? "warning" : "critical"}>
                  {plant.healthStatus === "healthy" ? "Healthy" : plant.healthStatus === "needs_attention" ? "Needs Attention" : "Critical"}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Watering */}
      <Card>
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-700">Watering Status</p>
              <p className={`text-sm mt-1 ${waterOverdue ? "text-blue-600 font-medium" : "text-slate-500"}`}>
                {d === null ? "Never watered" : `Last watered ${d} day${d !== 1 ? "s" : ""} ago`}
                {plant.waterFreqDays ? ` · every ${plant.waterFreqDays} days` : ""}
              </p>
            </div>
            <Button onClick={markWatered} variant="outline" className="gap-2 border-blue-200 text-blue-600 hover:bg-blue-50">
              <Droplets size={16}/> Mark Watered
            </Button>
          </div>
          {waterOverdue && (
            <div className="mt-3 p-3 bg-blue-50 rounded-xl border border-blue-200">
              <p className="text-sm text-blue-700 font-medium">💧 This plant needs watering!</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Details */}
      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-sm">Details</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {[
            { label: "Location", field: "location", placeholder: "e.g. Living room" },
            { label: "Light", field: "light", placeholder: "e.g. Indirect light" },
            { label: "Nickname", field: "nickname", placeholder: "e.g. Monty" },
          ].map(({ label, field, placeholder }) => (
            <div key={field} className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-500 w-20 flex-shrink-0 uppercase tracking-wide">{label}</span>
              {editing ? (
                <Input value={(form as any)[field] || ""} onChange={e => set(field, e.target.value)} placeholder={placeholder} className="text-sm" />
              ) : (
                <span className="text-sm text-slate-700">{(plant as any)[field] || <span className="text-slate-400 italic">Not set</span>}</span>
              )}
            </div>
          ))}
          {editing && (
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Water every (days)</label>
              <Input type="number" min={1} max={90} value={form.waterFreqDays || ""} onChange={e => set("waterFreqDays", Number(e.target.value))} />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-sm">Notes</CardTitle></CardHeader>
        <CardContent>
          {editing ? (
            <textarea value={form.notes || ""} onChange={e => set("notes", e.target.value)}
              rows={4} placeholder="Care notes, observations…"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] resize-none bg-[var(--color-background)]" />
          ) : (
            <p className="text-sm text-slate-600 whitespace-pre-wrap">{plant.notes || <span className="text-slate-400 italic">No notes yet.</span>}</p>
          )}
        </CardContent>
      </Card>

      {/* Reminders for this plant */}
      {reminders.length > 0 && (
        <Card>
          <CardHeader className="pb-3"><CardTitle className="text-sm">Upcoming Reminders</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {reminders.map(r => (
              <div key={r.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-lg">{REMINDER_ICONS[r.type]}</span>
                <div className="flex-1">
                  <p className="text-sm font-medium capitalize">{r.type}</p>
                  <p className="text-xs text-slate-500">Due {r.dueDate}{r.notes ? ` · ${r.notes}` : ""}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <div className="flex gap-3 pb-4">
        <Link to="/diagnose" className="flex-1">
          <Button variant="outline" className="w-full gap-2">🔍 Diagnose with AI</Button>
        </Link>
        <Link to="/reminders" className="flex-1">
          <Button variant="outline" className="w-full gap-2">🔔 Set Reminder</Button>
        </Link>
      </div>
    </div>
  );
}
