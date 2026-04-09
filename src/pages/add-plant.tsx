import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addPlant, PLANT_EMOJIS, type Plant } from "@/src/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Badge } from "@/src/components/ui/badge";
import { ArrowLeft, Leaf } from "lucide-react";
import { Link } from "react-router-dom";

const LIGHT_OPTIONS = ["Full sun", "Indirect light", "Low light", "Shade"];

export default function AddPlantPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    species: "",
    nickname: "",
    location: "",
    light: "",
    waterFreqDays: 7,
    healthStatus: "healthy" as Plant["healthStatus"],
    notes: "",
    imageEmoji: "🌿",
    lastWatered: new Date().toISOString().slice(0, 10),
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function set(field: string, value: any) {
    setForm(f => ({ ...f, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) { setError("Plant name is required."); return; }
    setSaving(true);
    const plant = addPlant({
      name: form.name.trim(),
      species: form.species.trim(),
      nickname: form.nickname.trim(),
      location: form.location.trim(),
      light: form.light,
      waterFreqDays: Number(form.waterFreqDays),
      healthStatus: form.healthStatus,
      notes: form.notes.trim(),
      imageEmoji: form.imageEmoji,
      lastWatered: form.lastWatered ? new Date(form.lastWatered).toISOString() : null,
    });
    navigate(`/plants/${plant.id}`);
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link to="/plants">
          <Button variant="ghost" size="icon"><ArrowLeft size={18} /></Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Add New Plant</h1>
          <p className="text-slate-500 text-sm">Fill in the details to start tracking your plant</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Emoji picker */}
        <Card>
          <CardHeader className="pb-3"><CardTitle className="text-sm flex items-center gap-2"><Leaf size={14}/>Choose an Emoji</CardTitle></CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {PLANT_EMOJIS.map(emoji => (
                <button
                  key={emoji} type="button"
                  onClick={() => set("imageEmoji", emoji)}
                  className={`text-2xl w-10 h-10 rounded-xl flex items-center justify-center transition-all border-2 ${form.imageEmoji === emoji ? "border-[var(--color-primary)] bg-green-50 scale-110" : "border-transparent hover:border-slate-200 hover:bg-slate-50"}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
            <div className="mt-4 p-4 bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl flex items-center justify-center">
              <span className="text-6xl">{form.imageEmoji}</span>
            </div>
          </CardContent>
        </Card>

        {/* Basic info */}
        <Card>
          <CardHeader className="pb-3"><CardTitle className="text-sm">Basic Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">Plant Name *</label>
              <Input value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. My Monstera" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">Species</label>
                <Input value={form.species} onChange={e => set("species", e.target.value)} placeholder="Monstera deliciosa" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">Nickname</label>
                <Input value={form.nickname} onChange={e => set("nickname", e.target.value)} placeholder="Monty" />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">Location</label>
              <Input value={form.location} onChange={e => set("location", e.target.value)} placeholder="Living room windowsill" />
            </div>
          </CardContent>
        </Card>

        {/* Care info */}
        <Card>
          <CardHeader className="pb-3"><CardTitle className="text-sm">Care Details</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">Light Conditions</label>
              <div className="flex flex-wrap gap-2">
                {LIGHT_OPTIONS.map(l => (
                  <button key={l} type="button"
                    onClick={() => set("light", l)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${form.light === l ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]" : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"}`}
                  >{l}</button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">Water Every (days)</label>
                <Input type="number" min={1} max={90} value={form.waterFreqDays} onChange={e => set("waterFreqDays", e.target.value)} />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">Last Watered</label>
                <Input type="date" value={form.lastWatered} onChange={e => set("lastWatered", e.target.value)} />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">Health Status</label>
              <div className="flex gap-2">
                {[
                  { value: "healthy", label: "Healthy", variant: "success" as const },
                  { value: "needs_attention", label: "Needs Attention", variant: "warning" as const },
                  { value: "critical", label: "Critical", variant: "critical" as const },
                ].map(opt => (
                  <button key={opt.value} type="button"
                    onClick={() => set("healthStatus", opt.value)}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold border-2 transition-all ${form.healthStatus === opt.value ? "border-[var(--color-primary)] bg-green-50" : "border-slate-100 bg-white"}`}
                  >
                    <Badge variant={opt.variant}>{opt.label}</Badge>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">Notes</label>
              <textarea
                value={form.notes}
                onChange={e => set("notes", e.target.value)}
                placeholder="Any special care instructions, history, or observations…"
                rows={3}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent resize-none bg-[var(--color-background)]"
              />
            </div>
          </CardContent>
        </Card>

        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

        <div className="flex gap-3">
          <Link to="/plants" className="flex-1">
            <Button variant="outline" type="button" className="w-full">Cancel</Button>
          </Link>
          <Button type="submit" className="flex-2 flex-1 gap-2" disabled={saving}>
            {saving ? "Saving…" : <><Leaf size={16}/> Add Plant</>}
          </Button>
        </div>
      </form>
    </div>
  );
}
