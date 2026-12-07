# Paradise Nursery Shopping Application

**Paradise Nursery** is an online plant shop built with **React**, **Redux Toolkit** and **Vite** as the final project for the Coursera course *Developing Front-End Apps with React*.

**Live demo:** https://robertjco6.github.io/e-plantShopping/

## Features

- **Landing page** with a background image, the company name, a paragraph about the company (`AboutUs.jsx`) and a **Get Started** button.
- **Product listing page** with 18 houseplants grouped into three categories (Air Purifying, Aromatic Fragrant, Low Maintenance), 6 plants per category. Each plant shows a thumbnail, name, description and price, plus an **Add to Cart** button that is disabled once the plant is in the cart.
- **Navbar** on the product listing and cart pages with links to Home, Plants and Cart, and a cart icon that shows the total number of items.
- **Shopping cart page** that shows the total number of plants and the total cost. Each plant has its thumbnail, name, unit price, subtotal, increase/decrease buttons and a delete button. It also has **Continue Shopping** and **Checkout** buttons (Checkout shows "Coming Soon").
- The cart state is managed with a Redux slice (`CartSlice.jsx`).

## Run locally

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

```bash
npm run deploy
```
