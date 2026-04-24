# ManaBazaar 2.0 Architecture

## Positioning

ManaBazaar 2.0 is designed as a venture-style rural commerce stack rather than a simple local listing app.

### Product improvements beyond the reference idea

- Language-first onboarding for Telugu, Hindi, and English
- OTP-led low-friction auth with role-based destination routing
- Trust layer with shop verification, moderation, and fraud workflows
- Revenue expansion through featured listings, SaaS tools, referrals, and loyalty
- Pincode clustering plus delivery radius data model for scale-ready expansion
- AI recommendation hooks through product recommendation scores and smart search hints

## Monorepo

```text
rtrp/
  client/
    src/
      components/
      context/
      data/
      pages/
  server/
    src/
      config/
      controllers/
      data/
      middleware/
      models/
      routes/
  docs/
```

## Frontend

- React + Vite for a fast demo-ready SPA
- Tailwind CSS for mobile-first UI
- Framer Motion for hero transitions and premium movement
- Context store for onboarding state, role selection, cart, wishlist, and pincode

### Main screens

- Landing page
- Language selection
- Phone + OTP authentication
- Role selection
- Customer home feed
- Shop listing
- Shop detail
- Product detail
- Cart and checkout
- Real-time order tracking
- Service booking
- Customer dashboard
- Shop owner dashboard
- Delivery partner dashboard
- Admin panel

## Backend

- Express REST API with role-aware middleware
- MongoDB-ready Mongoose schemas
- Mock seed dataset to support demo mode without live infra
- JWT auth contract that can later back live OTP providers

### API routes

- `GET /api/health`
- `POST /api/auth/request-otp`
- `POST /api/auth/verify-otp`
- `GET /api/catalog/home`
- `GET /api/catalog/shops`
- `GET /api/catalog/shops/:shopId`
- `GET /api/catalog/products/:productId`
- `GET /api/orders`
- `POST /api/orders`
- `GET /api/orders/:orderId/track`
- `GET /api/admin/summary`

## Data model

### Core collections

- Users
- Shops
- Products
- Orders
- Reviews
- Announcements
- Categories

### Scale-ready fields

- `pincode`
- `deliveryRadiusKm`
- `coordinates`
- `verified`
- `featured`
- `recommendationScore`
- `loyaltyPoints`

## Demo strategy

- Seed data gives realistic products, users, shops, and orders
- Demo OTP is fixed to `1234`
- Demo accounts cover all 4 roles
- UI copy is structured for startup-style storytelling and investor walkthroughs
