import { Leaf } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-2 font-bold text-xl text-[var(--color-primary)]">
      <div className="bg-[var(--color-primary)] text-white p-1.5 rounded-lg">
        <Leaf size={20} />
      </div>
      <span>PlantPal</span>
    </div>
  );
}
