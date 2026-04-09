import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Badge } from "@/src/components/ui/badge";
import { Search, BookOpen } from "lucide-react";

const PLANTS = [
  { emoji: "🌿", name: "Monstera", species: "Monstera deliciosa", difficulty: "Easy", light: "Indirect", water: "Weekly", humidity: "High", notes: "Wipe leaves monthly. Toxic to pets." },
  { emoji: "🌵", name: "Cactus", species: "Various", difficulty: "Easy", light: "Full sun", water: "Every 2–3 weeks", humidity: "Low", notes: "Use well-draining soil. Drought tolerant." },
  { emoji: "🌸", name: "Peace Lily", species: "Spathiphyllum", difficulty: "Easy", light: "Low light", water: "Weekly", humidity: "High", notes: "Droops when thirsty — reliable signal. Toxic." },
  { emoji: "🎍", name: "Snake Plant", species: "Sansevieria trifasciata", difficulty: "Very Easy", light: "Any", water: "Every 2–4 weeks", humidity: "Low", notes: "Nearly indestructible. Tolerates neglect." },
  { emoji: "🌱", name: "Pothos", species: "Epipremnum aureum", difficulty: "Easy", light: "Low–Indirect", water: "Weekly", humidity: "Medium", notes: "Trails beautifully. Toxic to pets." },
  { emoji: "🌺", name: "Fiddle Leaf Fig", species: "Ficus lyrata", difficulty: "Hard", light: "Bright indirect", water: "Weekly", humidity: "High", notes: "Hates being moved. Sensitive to drafts." },
  { emoji: "🌴", name: "Parlor Palm", species: "Chamaedorea elegans", difficulty: "Easy", light: "Low–Indirect", water: "Weekly", humidity: "Medium", notes: "Great indoor palm. Non-toxic." },
  { emoji: "🍀", name: "Rubber Plant", species: "Ficus elastica", difficulty: "Medium", light: "Bright indirect", water: "Every 1–2 weeks", humidity: "Medium", notes: "Wipe large leaves. Toxic to pets." },
  { emoji: "🌻", name: "ZZ Plant", species: "Zamioculcas zamiifolia", difficulty: "Very Easy", light: "Low–Bright indirect", water: "Every 2–3 weeks", humidity: "Low", notes: "Stores water in rhizomes. Perfect for beginners." },
  { emoji: "🌾", name: "Spider Plant", species: "Chlorophytum comosum", difficulty: "Easy", light: "Indirect", water: "Weekly", humidity: "Medium", notes: "Produces babies. Non-toxic, great for air quality." },
  { emoji: "🌹", name: "Aloe Vera", species: "Aloe barbadensis", difficulty: "Easy", light: "Full sun", water: "Every 3 weeks", humidity: "Low", notes: "Gel soothes burns. Don't over-water." },
  { emoji: "🪴", name: "Bird of Paradise", species: "Strelitzia reginae", difficulty: "Medium", light: "Full sun", water: "Weekly", humidity: "Medium", notes: "Needs lots of light to bloom indoors." },
];

const DIFFICULTY_VARIANT = { "Very Easy": "success", Easy: "secondary", Medium: "warning", Hard: "critical" } as const;

export default function LibraryPage() {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = PLANTS.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.species.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <BookOpen size={24} className="text-[var(--color-primary)]" />
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Plant Care Library</h1>
          <p className="text-slate-500 text-sm">Quick reference guides for popular houseplants</p>
        </div>
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <Input placeholder="Search plants…" value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(p => (
          <Card key={p.name} className={`cursor-pointer hover:shadow-md transition-shadow ${expanded === p.name ? "ring-2 ring-[var(--color-primary)]" : ""}`}
            onClick={() => setExpanded(expanded === p.name ? null : p.name)}>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{p.emoji}</div>
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-sm">{p.name}</CardTitle>
                  <p className="text-xs text-slate-400 italic">{p.species}</p>
                </div>
                <Badge variant={DIFFICULTY_VARIANT[p.difficulty as keyof typeof DIFFICULTY_VARIANT] || "default"} className="text-xs flex-shrink-0">
                  {p.difficulty}
                </Badge>
              </div>
            </CardHeader>
            {expanded === p.name && (
              <CardContent className="pt-0 space-y-2 text-sm">
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "☀️ Light", value: p.light },
                    { label: "💧 Watering", value: p.water },
                    { label: "💦 Humidity", value: p.humidity },
                  ].map(item => (
                    <div key={item.label} className="bg-slate-50 rounded-xl p-2">
                      <p className="text-xs text-slate-500">{item.label}</p>
                      <p className="font-medium text-slate-700">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-green-50 rounded-xl p-3 border border-green-100">
                  <p className="text-xs font-semibold text-green-700 mb-1">💡 Tips</p>
                  <p className="text-xs text-green-800">{p.notes}</p>
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          <BookOpen size={40} className="mx-auto mb-3" />
          <p>No plants found for "{search}"</p>
        </div>
      )}
    </div>
  );
}
