# ShopSphere — Full-Stack E-Commerce Capstone

deployment link - https://shop-sphere-ecommerce-blond.vercel.app

ShopSphere is a MERN-style e-commerce demo with a React + Vite storefront, Express REST API, MongoDB/Mongoose persistence, JWT authentication, customer and admin areas, product catalogue, cart, wishlist, address book, simulated checkout, order history, reviews and admin inventory tools.

## What is included

- **144 demo products** across **12 categories** (12 products per category).
- Local product-matched SVG artwork for every catalogue item, plus category artwork. Product art is bundled in the project and does not require an image API key.
- Store navigation: Shop, New Arrivals, Best Sellers, Deals, Under ₹999 and a live category menu.
- Search, category browsing, sorting, product detail pages, wishlist, cart and checkout.
- Customer account, saved addresses, order history and order details.
- Admin dashboard for overview, inventory, order status and customer list.
- MongoDB database name: `shopsphere`.

## Technology

- Frontend: React 18, Vite, React Router, Axios, Lucide icons and responsive CSS
- Backend: Node.js, Express, Mongoose, JWT, bcryptjs, Helmet, CORS and rate limiting
- Database: MongoDB Atlas or local MongoDB

## Requirements

- Node.js 18 or newer (Node.js 20 LTS recommended)
- npm
- MongoDB Atlas account or MongoDB Community Server
- Internet access for installing npm packages and connecting to MongoDB Atlas

## Setup in VS Code (Windows)

### 1. Open the project

1. Extract the ZIP.
2. Open the inner `shopsphere` folder in VS Code — the folder containing the root `package.json`.

### 2. Configure MongoDB safely

1. Open `server/.env.example`.
2. Make a copy named `.env` in the same `server` folder, or copy your existing working ShopSphere `server/.env` into this folder.
3. Keep your MongoDB URI pointed to the **`shopsphere`** database. Do not use your separate SCPMS database credentials or database name.
4. Keep your existing JWT secret private. Never share or upload `.env`.

Example values (use your own private values):

```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_DATABASE_USER:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/shopsphere?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_private_secret
CLIENT_URL=http://localhost:5173
ADMIN_NAME=ShopSphere Admin
ADMIN_EMAIL=admin@shopsphere.demo
ADMIN_PASSWORD=change_this_demo_password
```

Do not paste your real connection string or JWT secret into screenshots, GitHub or chat.

### 3. Install dependencies

Open the VS Code terminal in the root `shopsphere` folder and run:

```bash
npm run install:all
```

### 4. Update the demo catalogue

Before running the seed, double-check that `server/.env` connects to the `shopsphere` database. Then run:

```bash
npm run seed
```

This updates the ShopSphere demo categories and 144 demo products so the local artwork paths are stored in MongoDB. The seed archives only its old generated demo product rows; it does not delete customer accounts, carts, wishlists, orders or reviews. Make a MongoDB backup before running database changes. Do not run the seed against SCPMS.

### 5. Start the application

```bash
npm run dev
```

Open:

- Storefront: http://localhost:5173
- Backend health check: http://localhost:5000/api/health

The frontend uses port `5173`; the API uses port `5000`.

## Demo administrator

The seed uses the values in your private `.env`. If you use the example defaults, the demo account is:

- Email: `admin@shopsphere.demo`
- Password: the value you set as `ADMIN_PASSWORD`

Change the demo password before any public deployment. Do not use a personal password.

## Main customer workflow

1. Register or sign in.
2. Browse the 12 categories, search products or use the navigation collections.
3. Open a product, select any available variant and add it to the cart.
4. Save favourites to the wishlist.
5. Add a delivery address and complete the simulated checkout.
6. Open My Orders to view the order and delivery status.

## Admin workflow

1. Sign in with the configured admin account.
2. Open the account icon and choose the admin dashboard.
3. Review sales/order/product/customer summary.
4. Add, edit or archive products.
5. Update order fulfilment status.

## Important notes

- Checkout is a **simulation**. No real payment gateway is connected and no card details are collected.
- Product prices, ratings and stock are sample academic-demo data.
- Product images are locally bundled illustrations designed to correspond to each product name/category; they are not retailer product photographs.
- The project is intended for local development and academic demonstration, not production deployment.
- Never commit `.env` or publish database credentials.

