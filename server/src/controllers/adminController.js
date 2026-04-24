import { announcements, orders, shops, users } from "../data/mockData.js";

export function getAdminSummary(req, res) {
  const verifiedShops = shops.filter((shop) => shop.verified).length;
  const featuredShops = shops.filter((shop) => shop.featured).length;

  return res.json({
    metrics: {
      totalUsers: users.length,
      totalOrders: orders.length,
      verifiedShops,
      featuredShops,
      fraudFlags: 3,
      contentQueue: 7
    },
    pendingApprovals: shops.filter((shop) => !shop.verified),
    announcements
  });
}
