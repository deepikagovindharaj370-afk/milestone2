# ShopEasy – React E-Commerce Storefront

A responsive e-commerce frontend built with React, Vite, React Router and the Fake Store API.

## Features
- Product listing from Fake Store API
- Product details page
- Search by product title
- Category filtering and price sorting
- Shopping cart with quantity increase/decrease and remove
- Cart badge and automatic totals
- Cart persistence using localStorage
- Loading, error, empty-cart and 404 states
- Responsive layout for mobile, tablet and desktop

## Tech stack
React, JavaScript, React Router, Context API, CSS, Vite, Fake Store API.

## Run locally
1. Install Node.js (LTS).
2. Extract the ZIP and open the `ecommerce-store` folder in VS Code.
3. Open Terminal in VS Code and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL shown in the terminal (usually http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```

## API
- `https://fakestoreapi.com/products`
- `https://fakestoreapi.com/products/:id`
- `https://fakestoreapi.com/products/categories`

## AI usage note
AI assistance was used to generate an initial project structure and explain/debug code. Review, understand, test and customize every component before submission. Add your own screenshots, GitHub repository URL and deployed URL before submitting.

## Before submission
- Test all pages and cart actions.
- Add desktop and mobile screenshots to this README.
- Push the project to a public GitHub repository.
- Deploy to Vercel or Netlify.
- Make at least 12 meaningful commits while developing.
