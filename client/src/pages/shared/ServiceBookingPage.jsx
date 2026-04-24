import { Ambulance, BriefcaseBusiness, Wrench } from "lucide-react";
import { AppShell } from "../../components/layout/AppShell";
import { GlassCard } from "../../components/ui/GlassCard";
import { Button } from "../../components/ui/Button";

export function ServiceBookingPage() {
  return (
    <AppShell title="Village services booking" subtitle="Extend commerce with high-frequency local services, which improves retention and monetization per pincode cluster.">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Electrician on call", "Same-day village circuit support with verified technicians.", Wrench],
          ["Health assistance", "Medicine pickup, clinic coordination, and elder support.", Ambulance],
          ["Local jobs and helpers", "Connect with delivery, labor, and part-time service requests.", BriefcaseBusiness]
        ].map(([title, text, Icon]) => (
          <GlassCard key={title} className="p-5">
            <div className="rounded-2xl bg-brand-50 p-3 text-brand-700 w-fit">
              <Icon size={20} />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-ink">{title}</h2>
            <p className="mt-3 text-sm text-slate-600">{text}</p>
            <Button className="mt-5 w-full bg-ink" onClick={() => window.alert(`${title} booked`)}>
              Book service
            </Button>
          </GlassCard>
        ))}
      </div>
    </AppShell>
  );
}
