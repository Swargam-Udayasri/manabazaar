import { Languages } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { GlassCard } from "../../components/ui/GlassCard";
import { Button } from "../../components/ui/Button";
import { LanguageSwitcher } from "../../components/ui/LanguageSwitcher";
import { useTranslation } from "../../context/TranslationContext";

export function LanguagePage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen items-center justify-center bg-hero-glow px-4 py-8">
      <GlassCard className="w-full max-w-xl p-6 sm:p-8">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] bg-brand-50 text-brand-700">
            <Languages size={28} />
          </div>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">{t("language.step")}</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-ink">{t("language.title")}</h1>
          <p className="mt-3 text-slate-600">{t("language.subtitle")}</p>
          <div className="mt-8 text-left">
            <LanguageSwitcher />
          </div>
          <div className="mt-6 flex gap-3">
            <Button variant="secondary" className="flex-1 w-full" onClick={() => navigate("/")}>
              {t("common.back")}
            </Button>
            <Button className="flex-1 bg-brand-600 hover:bg-brand-700" onClick={() => navigate("/login")}>
              {t("common.continue")}
            </Button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
