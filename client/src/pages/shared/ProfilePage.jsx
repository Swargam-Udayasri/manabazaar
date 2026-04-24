import { Globe, MapPin, Phone, User2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppShell } from "../../components/layout/AppShell";
import { GlassCard } from "../../components/ui/GlassCard";
import { useApp } from "../../context/AppContext";
import { LanguageSwitcher } from "../../components/ui/LanguageSwitcher";
import { useTranslation } from "../../context/TranslationContext";
import { getRouteForRole } from "../../lib/routes";

export function ProfilePage() {
  const navigate = useNavigate();
  const { user, phone, role, chooseRole } = useApp();
  const { language, t } = useTranslation();

  return (
    <AppShell
      title={t("profile.title")}
      subtitle={t("profile.subtitle")}
      showSearch={false}
    >
      <GlassCard className="max-w-4xl p-6">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            [t("profile.name"), user?.name || "Demo user", User2],
            [t("profile.phone"), phone || "Not logged in", Phone],
            [t("profile.language"), language.toUpperCase(), Globe],
            [t("profile.role"), t(`profile.${role}`), MapPin]
          ].map(([label, value, Icon]) => (
            <div key={label} className="rounded-[24px] bg-white/80 p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-brand-50 p-3 text-brand-700">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="font-semibold text-ink">{value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-[24px] bg-white/80 p-4">
            <LanguageSwitcher />
          </div>

          <div className="rounded-[24px] bg-white/80 p-4">
            <label className="mb-2 block text-sm font-semibold text-slate-700">{t("common.changeRole")}</label>
            <select
              value={role}
              onChange={(event) => {
                const nextRole = event.target.value;
                chooseRole(nextRole);
                navigate(getRouteForRole(nextRole));
              }}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium capitalize text-ink outline-none"
            >
              <option value="customer">{t("profile.customer")}</option>
              <option value="shop_owner">{t("profile.shop_owner")}</option>
              <option value="delivery_partner">{t("profile.delivery_partner")}</option>
              <option value="admin">{t("profile.admin")}</option>
            </select>
          </div>
        </div>
      </GlassCard>
    </AppShell>
  );
}
