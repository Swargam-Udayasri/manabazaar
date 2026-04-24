import { ArrowRight, Trash2, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppShell } from "../../components/layout/AppShell";
import { Button } from "../../components/ui/Button";
import { GlassCard } from "../../components/ui/GlassCard";
import { formatCurrency } from "../../lib/utils";
import { useApp } from "../../context/AppContext";
import { useTranslation } from "../../context/TranslationContext";

export function CartPage() {
  const navigate = useNavigate();
  const { cart, removeFromCart } = useApp();
  const { t } = useTranslation();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = cart.length ? 29 : 0;
  const total = subtotal + deliveryFee;

  return (
    <AppShell title={t("cart.title")} subtitle={t("cart.subtitle")}>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <GlassCard className="p-5">
          {cart.length ? (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-[24px] bg-white/80 p-4">
                  <div>
                    <p className="font-semibold text-ink">{item.name}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.shop}</p>
                  </div>
                  <div className="flex items-center gap-3 text-right">
                    <button onClick={() => removeFromCart(item.id)} className="rounded-full bg-slate-100 p-2 text-slate-500">
                      <Trash2 size={16} />
                    </button>
                    <p className="font-bold text-ink">{formatCurrency(item.price * item.quantity)}</p>
                    <p className="mt-1 text-sm text-slate-500">Qty {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] bg-slate-50 p-8 text-center">
              <p className="font-display text-2xl font-bold text-ink">{t("cart.empty")}</p>
              <p className="mt-3 text-sm text-slate-600">{t("cart.emptyText")}</p>
            </div>
          )}
        </GlassCard>
        <GlassCard className="p-5">
          <h3 className="font-display text-2xl font-bold text-ink">{t("cart.summary")}</h3>
          <div className="mt-5 space-y-3 text-sm text-slate-600">
            <div className="flex items-center justify-between"><span>{t("cart.subtotal")}</span><span>{formatCurrency(subtotal)}</span></div>
            <div className="flex items-center justify-between"><span>{t("cart.deliveryFee")}</span><span>{formatCurrency(deliveryFee)}</span></div>
            <div className="flex items-center justify-between font-bold text-ink"><span>{t("cart.total")}</span><span>{formatCurrency(total)}</span></div>
          </div>
          <div className="mt-3 rounded-[24px] bg-white/80 p-4 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <Wallet size={16} className="text-brand-600" />
              {t("cart.paymentHint")}
            </div>
          </div>
          <div className="mt-6 inline-flex w-full">
            <Button className="w-full bg-ink" onClick={() => navigate("/tracking")}>
              {t("common.placeDemoOrder")} <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}
