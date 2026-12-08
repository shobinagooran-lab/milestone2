# ShopEase — React E-Commerce Storefront

A responsive e-commerce frontend built with React, Vite, React Router and Context API. Product information is fetched from the free [Fake Store API](https://fakestoreapi.com/).

## Features

- Product listing with image, title, price and rating
- Search products by title
- Filter by category
- Sort prices low-to-high and high-to-low
- Product detail pages
- Add to cart from listing and detail pages
- Increase/decrease quantity and remove cart items
- Live cart badge and calculated totals
- Cart persistence with `localStorage`
- Loading, error, empty-cart and 404 states
- Responsive layout for mobile, tablet and desktop

## Tech stack

- React functional components and hooks (`useState`, `useEffect`, `useContext`)
- React Router
- Context API
- Plain CSS
- Fake Store API
- Vite

## Run locally

1. Install [Node.js](https://nodejs.org/).
2. Extract this ZIP and open the project folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

Create a production build with `npm run build`.

## API endpoints used

- `GET https://fakestoreapi.com/products`
- `GET https://fakestoreapi.com/products/:id`
- `GET https://fakestoreapi.com/products/categories`

## Project structure

```text
src/
  components/
    Navbar.jsx
    ProductCard.jsx
    ProductGrid.jsx
    Loader.jsx
  context/
    CartContext.jsx
  pages/
    Home.jsx
    ProductDetails.jsx
    Cart.jsx
    NotFound.jsx
  App.jsx
  main.jsx
  styles.css
```

## GitHub and deployment

1. Create a public GitHub repository.
2. Run `git init`, add the files, and commit your work.
3. Push the repository to GitHub.
4. Import the repository into Vercel or Netlify.
5. Use `npm run build` as the build command and `dist` as the output directory.

For a Vite single-page app, configure your host to rewrite application routes to `/index.html` so direct visits to `/product/:id` and `/cart` work.

## Screenshots

Add your own desktop and mobile screenshots here after running the app:

- `screenshots/desktop.png`
- `screenshots/mobile.png`

## AI usage note

AI assistance was used to create a starter implementation and project documentation. Review, test, customize, and understand every component before submission. Be prepared to explain the React concepts and code during your viva.

## Important

The Fake Store API is a demo API. This project keeps cart data in browser state and `localStorage`; it does not submit real orders or process payments.
