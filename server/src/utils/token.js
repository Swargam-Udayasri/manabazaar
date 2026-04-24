import jwt from "jsonwebtoken";

export function createToken(user) {
  return jwt.sign(
    {
      userId: user._id,
      phone: user.phone,
      role: user.role
    },
    process.env.JWT_SECRET || "demo-secret",
    { expiresIn: "7d" }
  );
}
