import { orders } from "../data/mockData.js";

export function getOrders(req, res) {
  const { role, userId } = req.user || {};

  if (role === "customer") {
    return res.json(orders.filter((order) => order.customerId === userId));
  }

  if (role === "delivery_partner") {
    return res.json(orders.filter((order) => order.deliveryPartnerId === userId));
  }

  return res.json(orders);
}

export function createOrder(req, res) {
  const nextOrder = {
    _id: `order_${orders.length + 1}`,
    ...req.body,
    status: "placed"
  };

  orders.push(nextOrder);
  return res.status(201).json(nextOrder);
}

export function trackOrder(req, res) {
  const order = orders.find((item) => item._id === req.params.orderId);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  return res.json(order);
}
