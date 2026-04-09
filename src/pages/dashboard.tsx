import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { getPlants, getReminders, daysSince, REMINDER_ICONS, type Plant, type Reminder } from "@/src/lib/store";
import { Sprout, BellRing, AlertTriangle, CheckCircle, Plus, Droplets } from "lucide-react";

export default function DashboardPage() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);

  useEffect(() => {
    setPlants(getPlants());
    setReminders(getReminders());
  }, []);

  const healthy = plants.filter(p => p.healthStatus === "healthy").length;
  const attention = plants.filter(p => p.healthStatus === "needs_attention").length;
  const critical = plants.filter(p => p.healthStatus === "critical").length;
  const today = new Date().toISOString().slice(0, 10);
  const dueToday = reminders.filter(r => !r.completed && r.dueDate <= today);
  const upcoming = reminders.filter(r => !r.completed && r.dueDate > today).slice(0, 3);

  // Plants needing water (overdue by their schedule)
  const needsWater = plants.filter(p => {
    if (!p.waterFreqDays) return false;
    const d = daysSince(p.lastWatered);
    return d === null || d >= p.waterFreqDays;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Welcome back! Here's how your garden is doing.</p>
        </div>
        <Link to="/add-plant">
          <Button className="gap-2"><Plus size={16} /> Add Plant</Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg"><Sprout size={18} className="text-blue-600" /></div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{plants.length}</p>
                <p className="text-xs text-slate-500">Total Plants</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-lg"><CheckCircle size={18} className="text-green-600" /></div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{healthy}</p>
                <p className="text-xs text-slate-500">Healthy</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 p-2 rounded-lg"><AlertTriangle size={18} className="text-yellow-600" /></div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{attention}</p>
                <p className="text-xs text-slate-500">Need Attention</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="bg-red-100 p-2 rounded-lg"><AlertTriangle size={18} className="text-red-600" /></div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{critical}</p>
                <p className="text-xs text-slate-500">Critical</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Due Today */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <BellRing size={16} className="text-[var(--color-primary)]" />
              Due Today
              {dueToday.length > 0 && (
                <Badge variant="destructive" className="ml-auto">{dueToday.length}</Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {dueToday.length === 0 ? (
              <div className="text-center py-6">
                <CheckCircle size={32} className="text-green-400 mx-auto mb-2" />
                <p className="text-sm text-slate-500">All caught up! No tasks due today.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {dueToday.map(r => {
                  const plant = plants.find(p => p.id === r.plantId);
                  const isOverdue = r.dueDate < today;
                  return (
                    <div key={r.id} className={`flex items-center gap-3 p-3 rounded-xl border ${isOverdue ? "border-red-200 bg-red-50" : "border-slate-100 bg-slate-50"}`}>
                      <span className="text-lg">{REMINDER_ICONS[r.type]}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 capitalize">{r.type} {plant ? `— ${plant.name}` : ""}</p>
                        <p className="text-xs text-slate-500">{isOverdue ? "⚠️ Overdue" : "Due today"}{r.notes ? ` · ${r.notes}` : ""}</p>
                      </div>
                      <Link to="/reminders">
                        <Button variant="outline" size="sm">View</Button>
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Needs Water */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Droplets size={16} className="text-blue-500" />
              Needs Watering
              {needsWater.length > 0 && (
                <Badge variant="warning" className="ml-auto">{needsWater.length}</Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {needsWater.length === 0 ? (
              <div className="text-center py-6">
                <Droplets size={32} className="text-blue-200 mx-auto mb-2" />
                <p className="text-sm text-slate-500">All plants are watered!</p>
              </div>
            ) : (
              <div className="space-y-2">
                {needsWater.slice(0, 5).map(p => {
                  const d = daysSince(p.lastWatered);
                  return (
                    <Link key={p.id} to={`/plants/${p.id}`}>
                      <div className="flex items-center gap-3 p-3 rounded-xl border border-blue-100 bg-blue-50 hover:bg-blue-100 transition-colors">
                        <span className="text-xl">{p.imageEmoji}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900">{p.name}</p>
                          <p className="text-xs text-slate-500">
                            {d === null ? "Never watered" : `Last watered ${d}d ago`} · every {p.waterFreqDays}d
                          </p>
                        </div>
                        <Droplets size={16} className="text-blue-500 flex-shrink-0" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Plants */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Sprout size={16} className="text-[var(--color-primary)]" />
              My Plants
            </CardTitle>
          </CardHeader>
          <CardContent>
            {plants.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-sm text-slate-500 mb-3">No plants yet. Add your first one!</p>
                <Link to="/add-plant"><Button size="sm" className="gap-1"><Plus size={14}/>Add Plant</Button></Link>
              </div>
            ) : (
              <div className="space-y-2">
                {plants.slice(0, 5).map(p => (
                  <Link key={p.id} to={`/plants/${p.id}`}>
                    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-colors">
                      <span className="text-xl">{p.imageEmoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">{p.name}</p>
                        <p className="text-xs text-slate-500 truncate">{p.species || "Unknown species"} · {p.location}</p>
                      </div>
                      <Badge variant={p.healthStatus === "healthy" ? "success" : p.healthStatus === "needs_attention" ? "warning" : "critical"} className="text-xs flex-shrink-0">
                        {p.healthStatus === "healthy" ? "Healthy" : p.healthStatus === "needs_attention" ? "Attention" : "Critical"}
                      </Badge>
                    </div>
                  </Link>
                ))}
                {plants.length > 5 && (
                  <Link to="/plants">
                    <Button variant="ghost" className="w-full text-xs text-slate-500">View all {plants.length} plants →</Button>
                  </Link>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming reminders */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <BellRing size={16} className="text-[var(--color-primary)]" />
              Upcoming Reminders
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcoming.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-sm text-slate-500 mb-3">No upcoming reminders.</p>
                <Link to="/reminders"><Button size="sm" variant="outline">Set a reminder</Button></Link>
              </div>
            ) : (
              <div className="space-y-2">
                {upcoming.map(r => {
                  const plant = plants.find(p => p.id === r.plantId);
                  return (
                    <div key={r.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50">
                      <span className="text-lg">{REMINDER_ICONS[r.type]}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900 capitalize">{r.type}{plant ? ` — ${plant.name}` : ""}</p>
                        <p className="text-xs text-slate-500">Due {r.dueDate}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
