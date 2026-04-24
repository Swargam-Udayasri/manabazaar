import { Bike, Shield, ShoppingBasket, Store } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { GlassCard } from "../../components/ui/GlassCard";
import { useApp } from "../../context/AppContext";
import { useTranslation } from "../../context/TranslationContext";

export function RoleSelectPage() {
  const navigate = useNavigate();
  const { role, chooseRole } = useApp();
  const { t } = useTranslation();
  const roles = [
    { id: "customer", title: t("roles.customer"), icon: ShoppingBasket, route: "/home", text: t("roles.customerText") },
    { id: "shop_owner", title: t("roles.shopOwner"), icon: Store, route: "/dashboard/shop-owner", text: t("roles.shopOwnerText") },
    { id: "delivery_partner", title: t("roles.deliveryPartner"), icon: Bike, route: "/dashboard/delivery", text: t("roles.deliveryPartnerText") },
    { id: "admin", title: t("roles.admin"), icon: Shield, route: "/dashboard/admin", text: t("roles.adminText") }
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-hero-glow px-4 py-8">
      <GlassCard className="w-full max-w-5xl p-6 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">{t("roles.step")}</p>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-ink">{t("roles.title")}</h1>
        <p className="mt-3 max-w-2xl text-slate-600">{t("roles.subtitle")}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {roles.map(({ id, title, text, route, icon: Icon }) => {
            const active = role === id;
            return (
              <button
                key={id}
                onClick={() => {
                  chooseRole(id);
                  navigate(route);
                }}
                className={`rounded-[28px] p-5 text-left transition ${
                  active ? "bg-ink text-white" : "bg-white/80 text-ink"
                }`}
              >
                <div className={`inline-flex rounded-2xl p-3 ${active ? "bg-white/10" : "bg-brand-50 text-brand-700"}`}>
                  <Icon size={22} />
                </div>
                <h2 className="mt-4 font-display text-xl font-bold">{title}</h2>
                <p className={`mt-2 text-sm ${active ? "text-white/70" : "text-slate-600"}`}>{text}</p>
              </button>
            );
          })}
        </div>
        <div className="mt-6">
          <Button variant="secondary" onClick={() => navigate("/login")}>{t("roles.backToLogin")}</Button>
        </div>
      </GlassCard>
    </div>
  );
}
