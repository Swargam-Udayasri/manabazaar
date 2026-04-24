import { MessageCircleMore, Phone, ShieldCheck, Star } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AppShell } from "../../components/layout/AppShell";
import { Button } from "../../components/ui/Button";
import { GlassCard } from "../../components/ui/GlassCard";
import { formatCurrency } from "../../lib/utils";
import { useApp } from "../../context/AppContext";

export function ShopDetailPage() {
  const navigate = useNavigate();
  const { shopId } = useParams();
  const { products, shops, addToCart } = useApp();
  const shop = shops.find((item) => item.id === shopId) || shops[0];
  const shopProducts = products.filter((item) => item.shopId === shop.id);

  return (
    <AppShell title={shop.name} subtitle={shop.description}>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <GlassCard className="overflow-hidden">
            <img src={shop.cover} alt={shop.name} className="h-72 w-full object-cover" />
            <div className="p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
                  {shop.category}
                </span>
                {shop.verified ? (
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-700">
                    <ShieldCheck size={14} className="text-brand-600" /> Verified seller
                  </span>
                ) : null}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Star size={14} className="text-amber-500" /> {shop.rating}
                </span>
                <span>{shop.deliveryTime}</span>
                <span>{shop.distance}</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button className="bg-brand-600 hover:bg-brand-700" onClick={() => window.alert(`Calling ${shop.name}`)}>
                  <Phone size={16} className="mr-2" /> Call shop
                </Button>
                <Button variant="secondary" onClick={() => window.alert(`Opening WhatsApp for ${shop.name}`)}>
                  <MessageCircleMore size={16} className="mr-2" /> WhatsApp inquiry
                </Button>
              </div>
            </div>
          </GlassCard>

          <section className="grid gap-4 sm:grid-cols-2">
            {shopProducts.map((product) => (
              <GlassCard key={product.id} className="overflow-hidden p-3">
                <img src={product.image} alt={product.name} className="h-44 w-full rounded-[24px] object-cover" />
                <div className="p-2 pt-4">
                  <Link to={`/products/${product.id}`} className="font-semibold text-ink">
                    {product.name}
                  </Link>
                  <p className="mt-2 text-sm text-slate-600">{product.category}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-bold text-ink">{formatCurrency(product.price)}</span>
                    <button
                      onClick={() => {
                        addToCart(product.id);
                        navigate("/cart");
                      }}
                      className="rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-white"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </section>
        </div>

        <GlassCard className="p-5">
          <h3 className="font-display text-2xl font-bold text-ink">Shop details</h3>
          <div className="mt-4 space-y-3">
            {shop.tags.map((tag) => (
              <div key={tag} className="rounded-[22px] bg-white/80 px-4 py-4 text-sm font-semibold text-slate-700">
                {tag}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}
