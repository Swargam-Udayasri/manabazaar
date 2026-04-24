import { Link, useNavigate } from "react-router-dom";
import { AppShell } from "../../components/layout/AppShell";
import { GlassCard } from "../../components/ui/GlassCard";
import { formatCurrency } from "../../lib/utils";
import { useApp } from "../../context/AppContext";
import { useTranslation } from "../../context/TranslationContext";

export function MyOrdersPage() {
  const navigate = useNavigate();
  const { myOrders, products, addToCart } = useApp();
  const { t } = useTranslation();

  return (
    <AppShell title={t("orders.title")} subtitle={t("orders.subtitle")}>
      <div className="space-y-4">
        {myOrders.map((order) => (
          <GlassCard key={order.id} className="p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-ink">{order.id}</p>
                <p className="mt-1 text-sm text-slate-500">{order.shop}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-brand-700">{order.status}</p>
                <p className="mt-1 text-sm text-slate-500">{formatCurrency(order.total)}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <Link to="/tracking" className="rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-white">
                {t("common.trackOrder")}
              </Link>
              <button
                onClick={() => {
                  products
                    .filter((product) => product.shopId === (order.shop === "Sri Lakshmi Kirana" ? "s1" : "s2"))
                    .slice(0, 2)
                    .forEach((product) => addToCart(product.id));
                  window.alert(t("orders.repeated"));
                  navigate("/cart");
                }}
                className="rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white"
              >
                {t("common.repeatOrder")}
              </button>
            </div>
          </GlassCard>
        ))}
      </div>
    </AppShell>
  );
}
