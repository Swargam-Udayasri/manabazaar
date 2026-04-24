import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { demoUsers, orders as demoOrders, products as demoProducts, shopRegistrationTemplate, shops as demoShops } from "../data/demoData";

const AppContext = createContext(null);

const initialState = {
  language: "en",
  phone: "",
  role: "customer",
  user: null,
  cart: [],
  wishlist: ["p2"],
  favoriteShops: ["s1"],
  selectedPincode: "502032",
  searchQuery: "",
  searchResultsLabel: "",
  shops: demoShops,
  products: demoProducts,
  myOrders: demoOrders,
  notificationsOpen: false
};

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem("manabazaar_state");
    return saved ? { ...initialState, ...JSON.parse(saved) } : initialState;
  });

  useEffect(() => {
    localStorage.setItem("manabazaar_state", JSON.stringify(state));
  }, [state]);

  const value = useMemo(
    () => ({
      ...state,
      setLanguage(language) {
        setState((prev) => ({ ...prev, language }));
      },
      login(phone, otp) {
        const user = demoUsers[phone];
        if (!user || user.otp !== otp) {
          return { success: false, message: "Invalid phone number or OTP" };
        }
        setState((prev) => ({ ...prev, phone, user, role: user.role }));
        return { success: true, user };
      },
      chooseRole(role) {
        setState((prev) => ({
          ...prev,
          role,
          user: prev.user ? { ...prev.user, role } : prev.user
        }));
      },
      addToCart(productId) {
        const product = state.products.find((item) => item.id === productId);
        if (!product) {
          return { success: false, message: "Product not found" };
        }

        setState((prev) => {
          const found = prev.cart.find((item) => item.id === productId);
          const nextCart = found
            ? prev.cart.map((item) =>
                item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
              )
            : [
                ...prev.cart,
                {
                  ...product,
                  quantity: 1,
                  shop: prev.shops.find((shop) => shop.id === product.shopId)?.name
                }
              ];
          return { ...prev, cart: nextCart };
        });

        return { success: true, message: "Added to cart" };
      },
      toggleWishlist(productId) {
        setState((prev) => ({
          ...prev,
          wishlist: prev.wishlist.includes(productId)
            ? prev.wishlist.filter((id) => id !== productId)
            : [...prev.wishlist, productId]
        }));
      },
      toggleFavoriteShop(shopId) {
        setState((prev) => ({
          ...prev,
          favoriteShops: prev.favoriteShops.includes(shopId)
            ? prev.favoriteShops.filter((id) => id !== shopId)
            : [...prev.favoriteShops, shopId]
        }));
      },
      updatePincode(selectedPincode) {
        setState((prev) => ({ ...prev, selectedPincode }));
      },
      setSearchQuery(searchQuery) {
        setState((prev) => ({ ...prev, searchQuery }));
      },
      triggerVoiceSearch() {
        setState((prev) => ({
          ...prev,
          searchQuery: "oil",
          searchResultsLabel: 'Voice search found results for "oil"'
        }));
      },
      triggerImageSearch() {
        setState((prev) => ({
          ...prev,
          searchQuery: "medicine",
          searchResultsLabel: 'Image search found results for "medicine"'
        }));
      },
      clearSearchFeedback() {
        setState((prev) => ({ ...prev, searchResultsLabel: "" }));
      },
      removeFromCart(productId) {
        setState((prev) => ({
          ...prev,
          cart: prev.cart.filter((item) => item.id !== productId)
        }));
      },
      approveShop(shopId) {
        setState((prev) => ({
          ...prev,
          shops: prev.shops.map((shop) =>
            shop.id === shopId
              ? { ...shop, approvalStatus: "approved", verified: true, open: true }
              : shop
          )
        }));
      },
      registerShop(formValues) {
        setState((prev) => ({
          ...prev,
          shops: [
            ...prev.shops,
            {
              id: `s${prev.shops.length + 1}`,
              ownerId: prev.user?.id || "shop_01",
              owner: prev.user?.name || "Shop Owner",
              rating: 0,
              deliveryTime: "25 mins",
              distance: "1.8 km",
              verified: false,
              open: false,
              approvalStatus: "pending",
              tags: ["Pending admin approval"],
              ...shopRegistrationTemplate,
              ...formValues
            }
          ]
        }));
      },
      addProductToShop(shopId, productForm) {
        const nextProduct = {
          id: `p${state.products.length + 1}`,
          shopId,
          rating: 4.5,
          originalPrice: productForm.price,
          badge: "New",
          ...productForm
        };
        setState((prev) => ({
          ...prev,
          products: [...prev.products, nextProduct]
        }));
        return nextProduct;
      },
      logout() {
        setState(initialState);
      }
    }),
    [state]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
