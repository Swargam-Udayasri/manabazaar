# ManaBazaar 2.0

ManaBazaar 2.0 is a demo-ready rural commerce platform for India that combines hyperlocal shopping, shop digitization, delivery coordination, and community-led discovery.

## Product Highlights

- Mobile-first onboarding with language selection, OTP login, role selection, and personalized dashboards
- Customer marketplace for kirana, medical, and pesticides & fertilizers shops
- Shop owner control center for products, inventory, orders, and analytics
- Delivery partner dispatch view with order routing and earnings snapshot
- Admin command center with approvals, fraud flags, analytics, and featured listings
- Premium differentiators including AI recommendations, loyalty, referrals, smart search, and pincode-led discovery

## Monorepo Structure

- `client`: React, Tailwind CSS, Framer Motion, React Router
- `server`: Node.js, Express, MongoDB-ready models, mock OTP auth, seed data

## Demo Flow

1. Select language
2. Login with phone number and OTP
3. Select role
4. Enter the chosen experience

## Demo Accounts

- Customer: `9876543210` / OTP `1234`
- Shop Owner: `9123456789` / OTP `1234`
- Delivery Partner: `9988776655` / OTP `1234`
- Admin: `9000000001` / OTP `1234`

## Suggested Commands

```bash
npm install
npm run dev:client
npm run dev:server
```

## Environment

Create `server/.env` with:

```bash
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/manabazaar
JWT_SECRET=super-secret-demo-key
CLIENT_URL=http://localhost:5173
```
