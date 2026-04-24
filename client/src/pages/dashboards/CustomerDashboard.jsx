import { Heart, Receipt, Repeat, Trophy } from "lucide-react";
import { AppShell } from "../../components/layout/AppShell";
import { GlassCard } from "../../components/ui/GlassCard";

export function CustomerDashboard() {
  return (
    <AppShell title="Customer dashboard" subtitle="Retention-first design with repeat orders, loyalty, wishlist conversion, and support-friendly visibility.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Loyalty points", "248", Trophy],
          ["Saved items", "12", Heart],
          ["Active orders", "2", Receipt],
          ["Reorder score", "82%", Repeat]
        ].map(([label, value, Icon]) => (
          <GlassCard key={label} className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-600">{label}</p>
              <div className="rounded-2xl bg-brand-50 p-3 text-brand-700"><Icon size={18} /></div>
            </div>
            <p className="mt-6 font-display text-4xl font-extrabold text-ink">{value}</p>
          </GlassCard>
        ))}
      </div>
    </AppShell>
  );
}
