import { createToken } from "../utils/token.js";
import { users } from "../data/mockData.js";

export function requestOtp(req, res) {
  const { phone } = req.body;
  const user = users.find((item) => item.phone === phone);

  if (!user) {
    return res.status(404).json({ message: "User not found in demo seed data" });
  }

  return res.json({
    success: true,
    otp: "1234",
    message: "Demo OTP generated"
  });
}

export function verifyOtp(req, res) {
  const { phone, otp, role } = req.body;
  const user = users.find((item) => item.phone === phone);

  if (!user || otp !== "1234") {
    return res.status(401).json({ message: "Invalid phone number or OTP" });
  }

  const userPayload = role ? { ...user, role } : user;

  return res.json({
    success: true,
    token: createToken(userPayload),
    user: userPayload
  });
}
