import { PlusCircle, ShoppingBag, Store, ToggleRight } from "lucide-react";
import { useMemo, useState } from "react";
import { AppShell } from "../../components/layout/AppShell";
import { GlassCard } from "../../components/ui/GlassCard";
import { Button } from "../../components/ui/Button";
import { useApp } from "../../context/AppContext";

const initialShopForm = {
  name: "",
  category: "kirana",
  village: "Kondapur",
  pincode: "502032",
  description: ""
};

const initialProductForm = {
  name: "",
  category: "General",
  price: 0,
  unit: "unit",
  image:
    "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=800&q=80"
};

export function ShopOwnerDashboard() {
  const { user, shops, products, registerShop, addProductToShop } = useApp();
  const [shopForm, setShopForm] = useState(initialShopForm);
  const [productForm, setProductForm] = useState(initialProductForm);
  const [selectedShopId, setSelectedShopId] = useState("");

  const ownerShops = useMemo(
    () => shops.filter((shop) => shop.ownerId === (user?.id || "shop_01")),
    [shops, user]
  );

  const approvedShops = ownerShops.filter((shop) => shop.approvalStatus === "approved");

  return (
    <AppShell title="Shop Owner" subtitle="Register shops first. Admin approval is required before adding products.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Total shops", String(ownerShops.length), Store],
          ["Approved shops", String(approvedShops.length), ToggleRight],
          ["Products live", String(products.filter((product) => approvedShops.some((shop) => shop.id === product.shopId)).length), PlusCircle],
          ["Today orders", "28", ShoppingBag]
        ].map(([label, value, Icon]) => (
          <GlassCard key={label} className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-600">{label}</p>
              <div className="rounded-2xl bg-brand-50 p-3 text-brand-700">
                <Icon size={18} />
              </div>
            </div>
            <p className="mt-6 font-display text-4xl font-extrabold text-ink">{value}</p>
          </GlassCard>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <GlassCard className="p-5">
          <h2 className="font-display text-2xl font-bold text-ink">Register new shop</h2>
          <div className="mt-4 space-y-3">
            <input
              value={shopForm.name}
              onChange={(event) => setShopForm((prev) => ({ ...prev, name: event.target.value }))}
              className="w-full rounded-[22px] border border-slate-200 bg-white px-4 py-3 outline-none"
              placeholder="Shop name"
            />
            <select
              value={shopForm.category}
              onChange={(event) => setShopForm((prev) => ({ ...prev, category: event.target.value }))}
              className="w-full rounded-[22px] border border-slate-200 bg-white px-4 py-3 outline-none"
            >
              <option value="kirana">Kirana</option>
              <option value="medical">Medical</option>
              <option value="agri">Pesticides & Fertilizers</option>
            </select>
            <textarea
              value={shopForm.description}
              onChange={(event) => setShopForm((prev) => ({ ...prev, description: event.target.value }))}
              className="min-h-28 w-full rounded-[22px] border border-slate-200 bg-white px-4 py-3 outline-none"
              placeholder="Shop description"
            />
            <Button
              className="w-full bg-brand-600 hover:bg-brand-700"
              onClick={() => {
                if (!shopForm.name.trim()) return;
                registerShop(shopForm);
                setShopForm(initialShopForm);
              }}
            >
              Register shop
            </Button>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <h2 className="font-display text-2xl font-bold text-ink">Add products</h2>
          {approvedShops.length ? (
            <div className="mt-4 space-y-3">
              <select
                value={selectedShopId}
                onChange={(event) => setSelectedShopId(event.target.value)}
                className="w-full rounded-[22px] border border-slate-200 bg-white px-4 py-3 outline-none"
              >
                <option value="">Select approved shop</option>
                {approvedShops.map((shop) => (
                  <option key={shop.id} value={shop.id}>
                    {shop.name}
                  </option>
                ))}
              </select>
              <input
                value={productForm.name}
                onChange={(event) => setProductForm((prev) => ({ ...prev, name: event.target.value }))}
                className="w-full rounded-[22px] border border-slate-200 bg-white px-4 py-3 outline-none"
                placeholder="Product name"
              />
              <input
                value={productForm.price}
                onChange={(event) => setProductForm((prev) => ({ ...prev, price: Number(event.target.value) }))}
                className="w-full rounded-[22px] border border-slate-200 bg-white px-4 py-3 outline-none"
                placeholder="Price"
                type="number"
              />
              <Button
                className="w-full bg-ink"
                onClick={() => {
                  if (!selectedShopId || !productForm.name.trim()) return;
                  addProductToShop(selectedShopId, productForm);
                  setProductForm(initialProductForm);
                }}
              >
                Add product
              </Button>
            </div>
          ) : (
            <div className="mt-4 rounded-[24px] bg-slate-50 p-5 text-sm text-slate-600">
              No approved shops yet. Register a shop and wait for admin approval before adding products.
            </div>
          )}
        </GlassCard>
      </div>

      <div className="mt-6 space-y-3">
        {ownerShops.map((shop) => (
          <GlassCard key={shop.id} className="p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-ink">{shop.name}</p>
                <p className="mt-1 text-sm text-slate-500">{shop.village}</p>
              </div>
              <div
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  shop.approvalStatus === "approved"
                    ? "bg-brand-50 text-brand-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {shop.approvalStatus}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </AppShell>
  );
}
