import { Filter, Heart, MapPinned, Phone, ShieldCheck, Store } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { AppShell } from "../../components/layout/AppShell";
import { GlassCard } from "../../components/ui/GlassCard";
import { useApp } from "../../context/AppContext";

export function ShopListingPage() {
  const [params, setParams] = useSearchParams();
  const { shops, favoriteShops, toggleFavoriteShop } = useApp();
  const category = params.get("category") || "all";

  const filteredShops = shops.filter((shop) => {
    const categoryMatch = category === "all" ? true : shop.category === category;
    const approvedMatch = shop.approvalStatus === "approved";
    return categoryMatch && approvedMatch;
  });

  return (
    <AppShell title="Shops" subtitle="Browse shops by category and location.">
      <div className="mb-5 flex flex-wrap gap-3">
        {[
          ["all", "All"],
          ["kirana", "Kirana"],
          ["medical", "Medicals"],
          ["agri", "Pesticides & Fertilizers"]
        ].map(([value, label]) => (
          <button
            key={value}
            onClick={() => setParams(value === "all" ? {} : { category: value })}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              category === value ? "bg-brand-600 text-white" : "bg-white/80 text-slate-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {filteredShops.map((shop) => (
            <GlassCard key={shop.id} className="overflow-hidden p-3">
              <div className="grid gap-4 md:grid-cols-[240px_1fr]">
                <Link to={`/shops/${shop.id}`} className="relative">
                  <img src={shop.cover} alt={shop.name} className="h-52 w-full rounded-[24px] object-cover" />
                  <button
                    onClick={(event) => {
                      event.preventDefault();
                      toggleFavoriteShop(shop.id);
                    }}
                    className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-500"
                  >
                    <Heart size={16} className={favoriteShops.includes(shop.id) ? "fill-rose-500 text-rose-500" : ""} />
                  </button>
                </Link>
                <div className="p-2">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <Link to={`/shops/${shop.id}`} className="font-display text-2xl font-bold text-ink">
                          {shop.name}
                        </Link>
                        {shop.verified ? <ShieldCheck size={18} className="text-brand-600" /> : null}
                      </div>
                      <p className="mt-2 text-slate-600">{shop.description}</p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        shop.open ? "bg-brand-50 text-brand-700" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {shop.open ? "Currently open" : "Closed now"}
                    </span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-600">
                    <span className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2">
                      <Store size={14} /> {shop.category}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2">
                      <MapPinned size={14} /> {shop.distance}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2">
                      <Filter size={14} /> {shop.deliveryTime}
                    </span>
                  </div>
                  <button
                    onClick={() => window.alert(`Calling ${shop.phone}`)}
                    className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white"
                  >
                    <Phone size={16} />
                    Call shop
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
        <GlassCard className="p-5">
          <h3 className="font-display text-2xl font-bold text-ink">Map view</h3>
          <p className="mt-3 text-sm text-slate-600">Nearby shops can be shown here with delivery radius support.</p>
          <div className="mt-5 rounded-[28px] bg-gradient-to-br from-brand-100 to-sky-100 p-6">
            <div className="h-72 rounded-[24px] border border-dashed border-brand-300 bg-white/60" />
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}
