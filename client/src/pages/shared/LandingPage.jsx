import { ArrowRight, BadgeCheck, Bot, MapPinned, Smartphone } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { investorFeatures } from "../../data/demoData";
import { Button } from "../../components/ui/Button";
import { GlassCard } from "../../components/ui/GlassCard";
import { useTranslation } from "../../context/TranslationContext";

export function LandingPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen overflow-hidden bg-hero-glow">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-[32px] p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-700">{t("landing.brand")}</p>
              <h1 className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-5xl">
                {t("landing.title")}
              </h1>
              <p className="mt-4 max-w-2xl text-base text-slate-600">{t("landing.subtitle")}</p>
            </div>
            <div className="hidden sm:block">
              <Button onClick={() => navigate("/language")}>
                {t("landing.launchDemo")} <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <GlassCard className="overflow-hidden p-6 sm:p-8">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <p className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-brand-700 w-fit">
                    {t("landing.badge")}
                  </p>
                  <h2 className="mt-4 font-display text-3xl font-extrabold text-ink">
                    {t("landing.heading")}
                  </h2>
                  <p className="mt-4 text-slate-600">{t("landing.body")}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button className="bg-brand-600 hover:bg-brand-700" onClick={() => navigate("/language")}>
                      {t("landing.startOnboarding")}
                    </Button>
                    <Button variant="secondary" onClick={() => navigate("/home")}>
                      {t("landing.investorWalkthrough")}
                    </Button>
                  </div>
                </div>
                <div className="grid gap-4">
                  {[
                    { icon: Smartphone, title: "Voice + image search", text: "Designed for low-friction product discovery." },
                    { icon: MapPinned, title: "Pincode-led growth", text: "Cluster expansion by village radius and density." },
                    { icon: Bot, title: "AI recommendations", text: "Basket boosts and reorder nudges drive retention." },
                    { icon: BadgeCheck, title: "Verified commerce", text: "Badges, moderation, and trust-led conversion." }
                  ].map(({ icon: Icon, title, text }) => (
                    <div key={title} className="rounded-[26px] bg-white/80 p-4">
                      <div className="flex items-start gap-3">
                        <div className="rounded-2xl bg-brand-50 p-3 text-brand-700">
                          <Icon size={18} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-ink">{title}</h3>
                          <p className="mt-1 text-sm text-slate-600">{text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>

            <div className="grid gap-4 md:grid-cols-2">
              {investorFeatures.map((feature) => (
                <GlassCard key={feature} className="p-5">
                  <p className="text-sm font-semibold text-slate-700">{feature}</p>
                </GlassCard>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <GlassCard className="h-full p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{t("landing.monetization")}</p>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-ink">{t("landing.growthTitle")}</h3>
              <div className="mt-6 space-y-4">
                {[
                  ["Commerce take rate", "Order commission from shops and brands"],
                  ["Featured discovery", "Sponsored placements and verified visibility"],
                  ["SaaS subscriptions", "Analytics, CRM, and campaign tools for sellers"],
                  ["Embedded finance", "Working capital and payout-linked products"]
                ].map(([title, text]) => (
                  <div key={title} className="rounded-[24px] bg-white/80 p-4">
                    <h4 className="font-semibold text-ink">{title}</h4>
                    <p className="mt-1 text-sm text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 inline-flex w-full">
                <Button className="w-full bg-ink" onClick={() => navigate("/language")}>
                  {t("landing.continueToApp")} <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
