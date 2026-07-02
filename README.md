# 💊 MediRun — Pharmacy & Health Delivery Platform

A full MERN stack pharmacy delivery platform with live GPS tracking, AI delivery fee calculation, reviews with +234 masking, and a full admin CMS.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://cloud.mongodb.com))
- Google Maps API key

---

### 1. Clone & install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure environment variables

**Backend** — copy and edit:
```bash
cd backend
cp .env.example .env
```

Fill in your `.env`:
```
PORT=5001
MONGO_URI=mongodb://localhost:27017/medirun
JWT_SECRET=your_long_random_secret_string
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
CLIENT_URL=http://localhost:3000
```

**Frontend** — copy and edit:
```bash
cd frontend
cp .env.example .env
```

Fill in your `.env`:
```
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
REACT_APP_API_URL=http://localhost:5001/api
REACT_APP_SOCKET_URL=http://localhost:5001
```

### 3. Seed the database (optional but recommended)

```bash
cd backend
node seed.js
```

This creates:
- Sample products (medicines, devices, vitamins)
- 3 demo riders
- Mock reviews with +234 Nigerian numbers
- An admin user: **admin@medirun.com / admin123**
- A customer user: **test@medirun.com / test123**

### 4. Run the app

Open two terminals:

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm start
```

Visit:
- **Store:** http://localhost:3000
- **Admin:** http://localhost:3000/admin

---

## 🗂 Project Structure

```
medirun/
├── backend/
│   ├── config/db.js              MongoDB connection
│   ├── middleware/auth.js         JWT + admin guard
│   ├── models/                   User, Product, Order, Rider, Review, DeliveryFeeRule, SiteContent
│   ├── routes/                   auth, products, orders, riders, reviews, delivery, siteContent
│   ├── routes/admin/             All 6 admin endpoints
│   ├── services/deliveryFeeService.js   Haversine + fee rules engine
│   ├── utils/phoneUtils.js       +234 masking
│   └── server.js                 Express + Socket.IO
│
└── frontend/
    ├── src/
    │   ├── components/           Navbar, ProductCard, ReviewCard, ReviewForm, LiveMap, DeliveryFeeWidget, OrderTracker
    │   ├── pages/                Home, ProductDetail, Auth, Cart, Checkout, TrackOrder, MyOrders
    │   ├── admin/pages/          Dashboard, ProductsCMS, OrdersCMS, RidersCMS, ReviewsCMS, HeroCMS, FeeRulesCMS
    │   ├── context/              AuthContext, CartContext
    │   ├── hooks/                useSocket, useDeliveryFee
    │   └── services/api.js       Axios instance
```

---

## 🔑 Key Features

| Feature | Details |
|---|---|
| **Live GPS tracking** | Socket.IO pushes rider location every 5 seconds. Customer sees real-time map. |
| **AI delivery fee** | Haversine distance × admin-configurable rules (base fee, per-km, peak hour surcharge). |
| **Reviews with +234** | All Nigerian phone numbers masked as `+234 803 ***4521`. |
| **Admin CMS** | Update hero text, categories, products, riders, reviews, delivery rules — all live. |
| **Responsive** | Mobile-first CSS, works on all screen sizes. |
| **JWT Auth** | Customer and admin roles. Protected routes on both frontend and backend. |

---

## 🌍 Getting Google Maps API Key

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Enable **Maps JavaScript API** and **Directions API**
3. Create an API key and restrict it to your domain
4. Add it to both `.env` files

---

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router 6, Socket.IO client |
| Backend | Node.js, Express 4, Socket.IO |
| Database | MongoDB + Mongoose |
| Maps | Google Maps JavaScript API + Directions API |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| Validation | express-validator |
| Notifications | react-hot-toast |

---

## 🛠 Admin Panel

Login with admin credentials at `/admin`. You can manage:

- **Products** — add, edit, delete, set stock, toggle active/inactive
- **Orders** — view all orders, update delivery status, see order details
- **Riders** — add riders, assign delivery zones, track status
- **Reviews** — approve, hide, or delete customer reviews
- **Hero / Banner** — edit homepage headline, badge, CTA, background color, category order
- **Delivery fees** — configure base fee, per-km rate, peak hours, free delivery threshold
