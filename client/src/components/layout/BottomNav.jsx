import { ClipboardList, Home, ShoppingCart, UserRound } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useApp } from "../../context/AppContext";

const items = [
  { to: "/home", icon: Home, label: "Home" },
  { to: "/cart", icon: ShoppingCart, label: "Cart" },
  { to: "/my-orders", icon: ClipboardList, label: "My Orders" },
  { to: "/profile", icon: UserRound, label: "Profile" }
];

export function BottomNav() {
  const location = useLocation();
  const { cart } = useApp();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white px-4 py-2 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] xl:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between">
        {items.map(({ to, icon: Icon, label }) => {
          const active = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`relative flex min-w-[64px] flex-col items-center gap-1 rounded-2xl px-3 py-2 text-xs font-medium ${
                active ? "text-brand-700" : "text-slate-500"
              }`}
            >
              <Icon size={22} />
              {to === "/cart" && cart.length ? (
                <span className="absolute right-2 top-1 rounded-full bg-brand-600 px-1.5 text-[10px] text-white">
                  {cart.length}
                </span>
              ) : null}
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
