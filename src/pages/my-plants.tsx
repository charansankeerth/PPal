import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPlants, daysSince, type Plant } from "@/src/lib/store";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Plus, Search, Sprout } from "lucide-react";

export default function MyPlantsPage() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => { setPlants(getPlants()); }, []);

  const filtered = plants.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.species.toLowerCase().includes(search.toLowerCase()) ||
    p.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Plants</h1>
          <p className="text-slate-500 text-sm">{plants.length} plant{plants.length !== 1 ? "s" : ""} in your collection</p>
        </div>
        <Link to="/add-plant">
          <Button className="gap-2"><Plus size={16} /> Add Plant</Button>
        </Link>
      </div>

      {plants.length > 0 && (
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search by name, species, or location…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <Sprout size={48} className="text-slate-200 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-slate-700 mb-2">
            {plants.length === 0 ? "No plants yet" : "No plants match your search"}
          </h2>
          <p className="text-slate-500 text-sm mb-6">
            {plants.length === 0 ? "Add your first plant to get started tracking your green collection!" : "Try a different search term."}
          </p>
          {plants.length === 0 && (
            <Link to="/add-plant"><Button className="gap-2"><Plus size={16} /> Add Your First Plant</Button></Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(plant => {
            const d = daysSince(plant.lastWatered);
            const waterOverdue = plant.waterFreqDays && (d === null || d >= plant.waterFreqDays);
            return (
              <Link key={plant.id} to={`/plants/${plant.id}`}>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 overflow-hidden cursor-pointer">
                  {/* Emoji header */}
                  <div className="h-28 bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center text-5xl">
                    {plant.imageEmoji}
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-slate-900 text-sm leading-tight">{plant.name}</h3>
                      <Badge
                        variant={plant.healthStatus === "healthy" ? "success" : plant.healthStatus === "needs_attention" ? "warning" : "critical"}
                        className="text-xs flex-shrink-0"
                      >
                        {plant.healthStatus === "healthy" ? "Healthy" : plant.healthStatus === "needs_attention" ? "⚠️ Attention" : "🔴 Critical"}
                      </Badge>
                    </div>
                    {plant.species && <p className="text-xs text-slate-500 italic">{plant.species}</p>}
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>📍 {plant.location || "No location"}</span>
                      <span className={waterOverdue ? "text-blue-600 font-medium" : ""}>
                        💧 {d === null ? "Never" : `${d}d ago`}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
          {/* Add new tile */}
          <Link to="/add-plant">
            <div className="bg-white rounded-2xl border-2 border-dashed border-slate-200 h-full min-h-[180px] flex flex-col items-center justify-center gap-2 text-slate-400 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer">
              <Plus size={28} />
              <span className="text-sm font-medium">Add Plant</span>
            </div>
          </Link>
        </div>
      )}
    </div>
  );
}
