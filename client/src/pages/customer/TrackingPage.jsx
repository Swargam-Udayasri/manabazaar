import { Bike, Clock3, MapPinned, Store } from "lucide-react";
import { AppShell } from "../../components/layout/AppShell";
import { GlassCard } from "../../components/ui/GlassCard";
import { useTranslation } from "../../context/TranslationContext";

export function TrackingPage() {
  const { t } = useTranslation();

  return (
    <AppShell title={t("tracking.title")} subtitle={t("tracking.subtitle")}>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <GlassCard className="overflow-hidden p-5">
          <div className="mb-4">
            <h3 className="font-display text-2xl font-bold text-ink">{t("tracking.mapTitle")}</h3>
            <p className="mt-2 text-sm text-slate-600">{t("tracking.mapSubtitle")}</p>
          </div>
          <div className="rounded-[28px] bg-gradient-to-br from-sky-100 to-emerald-100 p-4">
            <div className="relative h-[420px] overflow-hidden rounded-[24px] border border-dashed border-brand-300 bg-[#edf7ff]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.12),transparent_20%),radial-gradient(circle_at_80%_30%,rgba(59,130,246,0.12),transparent_22%),linear-gradient(135deg,rgba(255,255,255,0.7),rgba(240,249,255,0.9))]" />
              <div className="absolute left-10 top-14 h-24 w-24 rounded-full bg-brand-100/70" />
              <div className="absolute right-12 top-24 h-20 w-20 rounded-full bg-sky-100/80" />
              <div className="absolute bottom-10 left-16 h-28 w-28 rounded-full bg-emerald-100/70" />
              <div className="absolute left-16 top-28 h-2 w-48 rotate-[18deg] rounded-full border-2 border-dashed border-brand-500 bg-transparent" />
              <div className="absolute left-44 top-40 h-2 w-40 -rotate-[22deg] rounded-full border-2 border-dashed border-brand-500 bg-transparent" />
              <div className="absolute left-8 top-20 rounded-full bg-white px-3 py-2 text-xs font-semibold text-brand-700 shadow-soft">Shop</div>
              <div className="absolute left-40 top-36 rounded-full bg-brand-600 px-3 py-2 text-xs font-semibold text-white shadow-soft">Rider</div>
              <div className="absolute bottom-16 right-8 rounded-full bg-white px-3 py-2 text-xs font-semibold text-emerald-700 shadow-soft">Home</div>
            </div>
          </div>
        </GlassCard>
        <div className="space-y-4">
          {[
            [t("tracking.accepted"), t("tracking.acceptedText"), Store],
            [t("tracking.outForDelivery"), t("tracking.outForDeliveryText"), Bike],
            [t("tracking.eta"), t("tracking.etaText"), Clock3],
            [t("tracking.location"), t("tracking.locationText"), MapPinned]
          ].map(([title, text, Icon]) => (
            <GlassCard key={title} className="p-5">
              <div className="flex items-start gap-3">
                <div className="rounded-2xl bg-brand-50 p-3 text-brand-700">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="font-semibold text-ink">{title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{text}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
