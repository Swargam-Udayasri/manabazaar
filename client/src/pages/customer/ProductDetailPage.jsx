import { Phone, ShieldCheck } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { AppShell } from "../../components/layout/AppShell";
import { Button } from "../../components/ui/Button";
import { GlassCard } from "../../components/ui/GlassCard";
import { formatCurrency } from "../../lib/utils";
import { useApp } from "../../context/AppContext";

export function ProductDetailPage() {
  const navigate = useNavigate();
  const { productId } = useParams();
  const { products, shops, addToCart } = useApp();
  const product = products.find((item) => item.id === productId) || products[0];
  const shop = shops.find((item) => item.id === product.shopId) || shops[0];

  return (
    <AppShell title={product.name} subtitle={`From ${shop.name} - ${shop.village}`}>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <GlassCard className="overflow-hidden p-4">
          <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
            <img src={product.image} alt={product.name} className="h-full min-h-80 w-full rounded-[28px] object-cover" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-700">{product.badge}</p>
              <h1 className="mt-3 font-display text-4xl font-extrabold text-ink">{product.name}</h1>
              <div className="mt-4 flex items-center gap-3">
                <span className="text-2xl font-extrabold text-ink">{formatCurrency(product.price)}</span>
                <span className="text-base text-slate-400 line-through">{formatCurrency(product.originalPrice)}</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  className="bg-brand-600 hover:bg-brand-700"
                  onClick={() => {
                    addToCart(product.id);
                    navigate("/cart");
                  }}
                >
                  Add to cart
                </Button>
                <Button variant="secondary" onClick={() => window.alert(`Calling ${shop.name}`)}>
                  <Phone size={16} className="mr-2" /> Order by call
                </Button>
              </div>
            </div>
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <h3 className="font-display text-2xl font-bold text-ink">Product details</h3>
          <div className="mt-5 space-y-3">
            {[
              `Category: ${product.category}`,
              `Unit: ${product.unit}`,
              `Shop: ${shop.name}`,
              shop.verified ? "Verified shop" : "Pending verification"
            ].map((text) => (
              <div key={text} className="rounded-[24px] bg-white/80 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-brand-50 p-3 text-brand-700">
                    <ShieldCheck size={18} />
                  </div>
                  <p className="text-sm text-slate-700">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}
