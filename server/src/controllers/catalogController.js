import { announcements, categories, products, reviews, shops } from "../data/mockData.js";

export function getHomeFeed(req, res) {
  const { pincode = "502032" } = req.query;
  const nearbyShops = shops.filter((shop) => shop.pincode === pincode);

  return res.json({
    searchHints: ["Rice", "Medicines", "Fertilizers", "Voice search Telugu"],
    categories,
    nearbyShops,
    trendingProducts: [...products].sort((a, b) => b.recommendationScore - a.recommendationScore),
    announcements: announcements.filter((item) => item.pincode === pincode),
    investorSignals: {
      repeatRate: 62,
      verifiedConversionLift: 32,
      averageDeliveryMins: 19
    }
  });
}

export function getShops(req, res) {
  const { pincode, category } = req.query;
  const filtered = shops.filter((shop) => {
    const pincodeMatch = pincode ? shop.pincode === pincode : true;
    const categoryMatch = category ? shop.category === category : true;
    return pincodeMatch && categoryMatch;
  });

  return res.json(filtered);
}

export function getShopById(req, res) {
  const shop = shops.find((item) => item._id === req.params.shopId);
  if (!shop) {
    return res.status(404).json({ message: "Shop not found" });
  }

  return res.json({
    ...shop,
    products: products.filter((item) => item.shopId === shop._id),
    reviews: reviews.filter((item) => item.shopId === shop._id)
  });
}

export function getProductById(req, res) {
  const product = products.find((item) => item._id === req.params.productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.json(product);
}
