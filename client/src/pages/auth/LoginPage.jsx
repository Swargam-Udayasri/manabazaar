import { MessageSquareShare, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { GlassCard } from "../../components/ui/GlassCard";
import { useApp } from "../../context/AppContext";
import { useTranslation } from "../../context/TranslationContext";

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useApp();
  const { t } = useTranslation();
  const [phone, setPhone] = useState("9876543210");
  const [otp, setOtp] = useState("1234");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const result = login(phone, otp);
    if (!result.success) {
      setError(t("login.invalidOtp"));
      return;
    }
    navigate("/role-select");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-hero-glow px-4 py-8">
      <GlassCard className="w-full max-w-4xl overflow-hidden">
        <div className="grid md:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-ink p-8 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-300">{t("login.step")}</p>
            <h1 className="mt-4 font-display text-3xl font-extrabold">{t("login.title")}</h1>
            <p className="mt-4 text-sm text-white/70">{t("login.subtitle")}</p>
            <div className="mt-8 space-y-4">
              <div className="rounded-[24px] bg-white/10 p-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={18} className="text-brand-300" />
                  <span className="font-semibold">{t("login.secureAuth")}</span>
                </div>
              </div>
              <div className="rounded-[24px] bg-white/10 p-4">
                <div className="flex items-center gap-3">
                  <MessageSquareShare size={18} className="text-brand-300" />
                  <span className="font-semibold">{t("login.lowLiteracy")}</span>
                </div>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">{t("login.accounts")}</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-ink">{t("login.enterPhone")}</h2>
            <div className="mt-8 space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">{t("login.phoneLabel")}</span>
                <input
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  className="w-full rounded-[24px] border border-slate-200 bg-white/80 px-4 py-4 outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">{t("login.otpLabel")}</span>
                <input
                  value={otp}
                  onChange={(event) => setOtp(event.target.value)}
                  className="w-full rounded-[24px] border border-slate-200 bg-white/80 px-4 py-4 outline-none"
                />
              </label>
            </div>
            {error ? <p className="mt-4 text-sm font-semibold text-rose-600">{error}</p> : null}
            <Button type="submit" className="mt-6 w-full bg-brand-600 hover:bg-brand-700">
              {t("login.verifyOtp")}
            </Button>
            <div className="mt-6 rounded-[24px] bg-slate-50 p-4 text-sm text-slate-600">
              {t("login.demoHint")}
            </div>
          </form>
        </div>
      </GlassCard>
    </div>
  );
}
