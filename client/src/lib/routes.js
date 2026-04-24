export function getRouteForRole(role) {
  switch (role) {
    case "shop_owner":
      return "/dashboard/shop-owner";
    case "delivery_partner":
      return "/dashboard/delivery";
    case "admin":
      return "/dashboard/admin";
    case "customer":
    default:
      return "/home";
  }
}
