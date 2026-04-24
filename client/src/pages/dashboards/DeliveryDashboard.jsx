import { Bike, Clock3, IndianRupee, MapPinned } from "lucide-react";
import { AppShell } from "../../components/layout/AppShell";
import { GlassCard } from "../../components/ui/GlassCard";
import { useApp } from "../../context/AppContext";

export function DeliveryDashboard() {
  const { myOrders } = useApp();

  return (
    <AppShell title="Delivery Partner" subtitle="View active deliveries, pickup details, and earnings.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Active deliveries", "4", Bike],
          ["Average ETA", "14 min", Clock3],
          ["Assigned area", "Kondapur", MapPinned],
          ["Earnings today", "Rs 860", IndianRupee]
        ].map(([label, value, Icon]) => (
          <GlassCard key={label} className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-600">{label}</p>
              <div className="rounded-2xl bg-brand-50 p-3 text-brand-700">
                <Icon size={18} />
              </div>
            </div>
            <p className="mt-6 font-display text-4xl font-extrabold text-ink">{value}</p>
          </GlassCard>
        ))}
      </div>
      <div className="mt-6 space-y-3">
        {myOrders.map((order) => (
          <GlassCard key={order.id} className="p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-ink">{order.id}</p>
                <p className="mt-1 text-sm text-slate-500">
                  Pickup from {order.shop} and deliver to {order.customer}
                </p>
              </div>
              <button
                onClick={() => window.alert(`${order.id} updated to in progress`)}
                className="rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white"
              >
                Mark in progress
              </button>
            </div>
          </GlassCard>
        ))}
      </div>
    </AppShell>
  );
}
