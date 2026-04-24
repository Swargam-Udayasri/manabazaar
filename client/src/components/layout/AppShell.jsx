import { Bell, CircleHelp, Heart, ImageIcon, MapPin, Mic, Search, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "./BottomNav";
import { useApp } from "../../context/AppContext";
import { GlassCard } from "../ui/GlassCard";
import { useTranslation } from "../../context/TranslationContext";

export function AppShell({ children, title, subtitle, showBottomNav = true, showSearch = false }) {
  const navigate = useNavigate();
  const [showGuide, setShowGuide] = useState(false);
  const { t } = useTranslation();
  const {
    selectedPincode,
    user,
    searchQuery,
    setSearchQuery,
    triggerVoiceSearch,
    triggerImageSearch,
    searchResultsLabel,
    clearSearchFeedback,
    wishlist,
    favoriteShops
  } = useApp();

  return (
    <div className="min-h-screen bg-hero-glow pb-24">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <header className="glass-panel mb-6 rounded-[30px] p-4 sm:p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-extrabold capitalize text-ink sm:text-4xl">{title}</h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">{subtitle}</p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-xs font-semibold text-slate-600">
                <MapPin size={14} className="text-brand-600" />
                {user?.locationLabel || `Pincode ${selectedPincode}`}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowGuide(true)}
                className="rounded-2xl bg-white/80 p-3 text-slate-600"
                aria-label="Help guide"
              >
                <CircleHelp size={18} />
              </button>
              <button
                onClick={() => navigate("/favorites")}
                className="relative rounded-2xl bg-white/80 p-3 text-slate-600"
                aria-label="Favorites"
              >
                <Heart size={18} className={wishlist.length || favoriteShops.length ? "fill-rose-500 text-rose-500" : ""} />
              </button>
              <button
                onClick={() => {
                  clearSearchFeedback();
                  navigate("/my-orders");
                }}
                className="rounded-2xl bg-white/80 p-3 text-slate-600"
                aria-label="Notifications"
              >
                <Bell size={18} />
              </button>
            </div>
          </div>
          {showSearch ? (
            <>
              <div className="mt-4 flex items-center gap-3 rounded-[24px] bg-white/80 px-4 py-3">
                <Search size={18} className="text-slate-400" />
                <input
                  className="w-full border-0 bg-transparent text-sm outline-none"
                  placeholder={t("common.searchPlaceholder")}
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
                <button onClick={triggerImageSearch} className="rounded-full bg-slate-100 p-2 text-slate-600" aria-label="Image search">
                  <ImageIcon size={16} />
                </button>
                <button onClick={triggerVoiceSearch} className="rounded-full bg-brand-50 p-2 text-brand-700" aria-label="Voice search">
                  <Mic size={16} />
                </button>
              </div>
              {searchResultsLabel ? <p className="mt-2 text-sm font-medium text-brand-700">{searchResultsLabel}</p> : null}
            </>
          ) : null}
        </header>
        {children}
      </div>

      {showGuide ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4">
          <GlassCard className="w-full max-w-lg p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-ink">{t("help.title")}</h2>
                <p className="mt-2 text-sm text-slate-600">{t("help.subtitle")}</p>
              </div>
              <button onClick={() => setShowGuide(false)} className="rounded-full bg-slate-100 p-2 text-slate-500">
                <X size={18} />
              </button>
            </div>
            <div className="mt-5 space-y-3">
              {[t("help.step1"), t("help.step2"), t("help.step3"), t("help.step4"), t("help.step5")].map((step, index) => (
                <div key={step} className="rounded-[22px] bg-white/80 p-4 text-sm text-slate-700">
                  <span className="mr-2 font-bold text-brand-700">{index + 1}.</span>
                  {step}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      ) : null}

      {showBottomNav ? <BottomNav /> : null}
    </div>
  );
}
