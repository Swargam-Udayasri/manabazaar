import { Heart, MapPin, Phone, Star } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { AppShell } from "../../components/layout/AppShell";
import { GlassCard } from "../../components/ui/GlassCard";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { categories } from "../../data/demoData";
import { formatCurrency } from "../../lib/utils";
import { useApp } from "../../context/AppContext";
import { useTranslation } from "../../context/TranslationContext";

export function HomePage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const {
    addToCart,
    toggleWishlist,
    toggleFavoriteShop,
    wishlist,
    favoriteShops,
    searchQuery,
    shops,
    products,
    user
  } = useApp();

  const filteredShops = shops.filter((shop) => {
    if (!searchQuery.trim()) return shop.approvalStatus === "approved";
    const query = searchQuery.toLowerCase();
    return (
      shop.approvalStatus === "approved" &&
      (shop.name.toLowerCase().includes(query) || shop.category.toLowerCase().includes(query))
    );
  });

  const filteredProducts = products.filter((product) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query);
  });

  return (
    <AppShell title={t("home.title")} subtitle={user?.locationLabel || "Kondapur, Sangareddy"} showSearch>
      <section>
        <SectionHeading eyebrow={t("home.categoriesEyebrow")} title={t("home.categoriesTitle")} />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <button key={category.id} onClick={() => navigate(`/shops?category=${category.id}`)} className="text-left">
              <GlassCard className="overflow-hidden p-3">
                <div className="flex h-36 items-center justify-center rounded-[24px] bg-white">
                  <img src={category.image} alt={category.title} className="max-h-28 max-w-full object-contain" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{t(`home.categories.${category.id}`, category.title)}</h3>
              </GlassCard>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <SectionHeading
          eyebrow={t("home.storesEyebrow")}
          title={t("home.storesTitle")}
          action={
            <Link to="/shops" className="text-sm font-semibold text-brand-700">
              {t("common.seeAll")}
            </Link>
          }
        />
        <div className="grid gap-4 xl:grid-cols-3">
          {filteredShops.map((shop) => (
            <div key={shop.id}>
              <GlassCard className="overflow-hidden">
                <Link to={`/shops/${shop.id}`}>
                  <div className="relative">
                    <img src={shop.cover} alt={shop.name} className="h-40 w-full object-cover" />
                    <button
                      onClick={(event) => {
                        event.preventDefault();
                        toggleFavoriteShop(shop.id);
                      }}
                      className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-500"
                    >
                      <Heart size={16} className={favoriteShops.includes(shop.id) ? "fill-rose-500 text-rose-500" : ""} />
                    </button>
                  </div>
                </Link>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link to={`/shops/${shop.id}`} className="font-display text-xl font-bold text-ink">
                        {shop.name}
                      </Link>
                      <p className="mt-1 text-sm text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={14} />
                          {shop.village}, {shop.distance}
                        </span>
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        shop.open ? "bg-brand-50 text-brand-700" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {shop.open ? t("common.open") : t("common.closed")}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Star size={14} className="text-amber-500" /> {shop.rating}
                    </span>
                    <span>{shop.deliveryTime}</span>
                  </div>
                  <button
                    onClick={() => window.alert(`Calling ${shop.phone}`)}
                    className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white"
                  >
                    <Phone size={16} />
                    {t("common.callShop")}
                  </button>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <SectionHeading eyebrow={t("home.productsEyebrow")} title={t("home.productsTitle")} />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {filteredProducts.map((product) => {
            const wished = wishlist.includes(product.id);
            return (
              <GlassCard key={product.id} className="overflow-hidden p-3">
                <div className="relative">
                  <img src={product.image} alt={product.name} className="h-40 w-full rounded-[24px] object-cover" />
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-500"
                  >
                    <Heart size={16} className={wished ? "fill-rose-500 text-rose-500" : ""} />
                  </button>
                </div>
                <div className="px-2 pb-2 pt-4">
                  <Link to={`/products/${product.id}`} className="mt-2 block font-semibold text-ink">
                    {product.name}
                  </Link>
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <span className="font-bold text-ink">{formatCurrency(product.price)}</span>
                    <span className="text-slate-400 line-through">{formatCurrency(product.originalPrice)}</span>
                  </div>
                  <button
                    onClick={() => {
                      addToCart(product.id);
                      navigate("/cart");
                    }}
                    className="mt-4 w-full rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-white"
                  >
                    {t("common.addToCart")}
                  </button>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>
    </AppShell>
  );
}
