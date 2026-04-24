import { AlertTriangle, BadgeCheck, BarChart3, Shield } from "lucide-react";
import { AppShell } from "../../components/layout/AppShell";
import { GlassCard } from "../../components/ui/GlassCard";
import { adminMetrics } from "../../data/demoData";
import { useApp } from "../../context/AppContext";

export function AdminDashboard() {
  const { shops, approveShop } = useApp();
  const pendingShops = shops.filter((shop) => shop.approvalStatus === "pending");

  return (
    <AppShell title="Admin" subtitle="Approve shops and manage platform operations.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {adminMetrics.map((item, index) => {
          const icons = [BarChart3, BadgeCheck, Shield, AlertTriangle];
          const Icon = icons[index];
          return (
            <GlassCard key={item.label} className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-600">{item.label}</p>
                <div className="rounded-2xl bg-brand-50 p-3 text-brand-700">
                  <Icon size={18} />
                </div>
              </div>
              <p className="mt-6 font-display text-4xl font-extrabold text-ink">{item.value}</p>
              <p className="mt-2 text-sm font-semibold text-brand-700">{item.delta}</p>
            </GlassCard>
          );
        })}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <GlassCard className="p-5">
          <h2 className="font-display text-2xl font-bold text-ink">Pending approvals</h2>
          <div className="mt-4 space-y-3">
            {pendingShops.length ? (
              pendingShops.map((shop) => (
                <div key={shop.id} className="flex items-center justify-between rounded-[24px] bg-white/80 p-4">
                  <div>
                    <p className="font-semibold text-ink">{shop.name}</p>
                    <p className="text-sm text-slate-500">
                      {shop.owner} - {shop.village}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => approveShop(shop.id)}
                      className="rounded-2xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => window.alert(`Reviewing ${shop.name}`)}
                      className="rounded-2xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600"
                    >
                      Review
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-[24px] bg-slate-50 p-4 text-sm text-slate-600">
                No pending shops. Approved requests disappear from this list automatically.
              </div>
            )}
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <h2 className="font-display text-2xl font-bold text-ink">Moderation actions</h2>
          <div className="mt-4 space-y-3">
            {["Featured listings", "Fraud reports", "Review moderation", "Content safety queue"].map((item) => (
              <button
                key={item}
                onClick={() => window.alert(`${item} opened`)}
                className="w-full rounded-[24px] bg-slate-50 px-4 py-4 text-left text-sm font-semibold text-slate-700"
              >
                {item}
              </button>
            ))}
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}
