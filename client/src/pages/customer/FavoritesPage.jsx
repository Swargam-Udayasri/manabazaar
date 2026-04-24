import { Link } from "react-router-dom";
import { AppShell } from "../../components/layout/AppShell";
import { GlassCard } from "../../components/ui/GlassCard";
import { formatCurrency } from "../../lib/utils";
import { useApp } from "../../context/AppContext";

export function FavoritesPage() {
  const { wishlist, favoriteShops, products, shops, addToCart, toggleFavoriteShop } = useApp();
  const favoriteProducts = products.filter((product) => wishlist.includes(product.id));
  const savedShops = shops.filter((shop) => favoriteShops.includes(shop.id));

  return (
    <AppShell title="Favorites" subtitle="Your saved products in one place." showSearch={false}>
      <h2 className="mb-4 font-display text-2xl font-bold text-ink">Favorite shops</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {savedShops.map((shop) => (
          <GlassCard key={shop.id} className="overflow-hidden p-3">
            <img src={shop.cover} alt={shop.name} className="h-44 w-full rounded-[24px] object-cover" />
            <div className="px-2 pb-2 pt-4">
              <Link to={`/shops/${shop.id}`} className="font-semibold text-ink">
                {shop.name}
              </Link>
              <div className="mt-4 flex items-center gap-3">
                <button
                  onClick={() => window.alert(`Calling ${shop.phone}`)}
                  className="rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white"
                >
                  Call shop
                </button>
                <button
                  onClick={() => toggleFavoriteShop(shop.id)}
                  className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-600"
                >
                  Remove
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <h2 className="mb-4 mt-8 font-display text-2xl font-bold text-ink">Favorite products</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {favoriteProducts.map((product) => (
          <GlassCard key={product.id} className="overflow-hidden p-3">
            <img src={product.image} alt={product.name} className="h-44 w-full rounded-[24px] object-cover" />
            <div className="px-2 pb-2 pt-4">
              <Link to={`/products/${product.id}`} className="font-semibold text-ink">
                {product.name}
              </Link>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-bold text-ink">{formatCurrency(product.price)}</span>
                <button
                  onClick={() => addToCart(product.id)}
                  className="rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-white"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </AppShell>
  );
}
