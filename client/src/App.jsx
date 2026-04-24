import { Navigate, Route, Routes } from "react-router-dom";
import { LandingPage } from "./pages/shared/LandingPage";
import { LanguagePage } from "./pages/auth/LanguagePage";
import { LoginPage } from "./pages/auth/LoginPage";
import { RoleSelectPage } from "./pages/auth/RoleSelectPage";
import { HomePage } from "./pages/customer/HomePage";
import { ShopListingPage } from "./pages/customer/ShopListingPage";
import { ShopDetailPage } from "./pages/customer/ShopDetailPage";
import { ProductDetailPage } from "./pages/customer/ProductDetailPage";
import { CartPage } from "./pages/customer/CartPage";
import { TrackingPage } from "./pages/customer/TrackingPage";
import { ServiceBookingPage } from "./pages/shared/ServiceBookingPage";
import { ProfilePage } from "./pages/shared/ProfilePage";
import { MyOrdersPage } from "./pages/customer/MyOrdersPage";
import { FavoritesPage } from "./pages/customer/FavoritesPage";
import { CustomerDashboard } from "./pages/dashboards/CustomerDashboard";
import { ShopOwnerDashboard } from "./pages/dashboards/ShopOwnerDashboard";
import { DeliveryDashboard } from "./pages/dashboards/DeliveryDashboard";
import { AdminDashboard } from "./pages/dashboards/AdminDashboard";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/language" element={<LanguagePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/role-select" element={<RoleSelectPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/shops" element={<ShopListingPage />} />
      <Route path="/shops/:shopId" element={<ShopDetailPage />} />
      <Route path="/products/:productId" element={<ProductDetailPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/my-orders" element={<MyOrdersPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/tracking" element={<TrackingPage />} />
      <Route path="/service-booking" element={<ServiceBookingPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/dashboard/customer" element={<CustomerDashboard />} />
      <Route path="/dashboard/shop-owner" element={<ShopOwnerDashboard />} />
      <Route path="/dashboard/delivery" element={<DeliveryDashboard />} />
      <Route path="/dashboard/admin" element={<AdminDashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
