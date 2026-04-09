import { Link } from "react-router-dom";
import { Navbar } from "@/src/components/layout/navbar";
import { Button } from "@/src/components/ui/button";
import { Leaf, Sprout, BellRing, Bot } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <Navbar />

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <Leaf size={14} /> AI-powered plant care
        </div>
        <h1 className="text-5xl font-bold text-slate-900 leading-tight mb-4">
          Your plants deserve<br />
          <span className="text-[var(--color-primary)]">the best care</span>
        </h1>
        <p className="text-lg text-slate-500 max-w-xl mx-auto mb-10">
          PlantPal helps you track your plant collection, set care reminders, and get AI-powered advice — all in one place.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link to="/dashboard">
            <Button size="lg">Get Started Free</Button>
          </Link>
          <Link to="/library">
            <Button size="lg" variant="outline">Browse Library</Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 pb-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Sprout, title: "Track Plants", desc: "Log every plant with species, location, watering schedule and health status." },
          { icon: BellRing, title: "Smart Reminders", desc: "Never forget to water again. Set custom care reminders for any plant." },
          { icon: Bot, title: "AI Diagnosis", desc: "Describe symptoms or upload a photo and get instant AI-powered plant advice." },
          { icon: Leaf, title: "Care Library", desc: "Browse guides for hundreds of popular houseplants and garden varieties." },
        ].map(f => (
          <div key={f.title} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <div className="bg-[var(--color-primary)]/10 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
              <f.icon size={20} className="text-[var(--color-primary)]" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
            <p className="text-sm text-slate-500">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
