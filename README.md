# Stride — React Shoe Store

A responsive online shoe-store demo built with **React**, **Vite**, and the React **useState** Hook.

## Features

- Browse a collection of six shoes with images, names, colours, and prices.
- Add shoes to the shopping cart.
- Adding a shoe already in the cart increases its quantity.
- Increase or decrease item quantities from the cart.
- Remove an item from the cart completely.
- View each item's subtotal, total item count, and overall cart total.
- Responsive layout for desktop and mobile screens.

## Requirements

- Node.js (LTS recommended)
- npm

## Run the project

1. Extract the ZIP file.
2. Open the extracted `React_Shoe_Store` folder in VS Code.
3. Open a terminal in that folder.
4. Install the dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

The production-ready files will be generated in the `dist` folder.

## How useState is used

The cart is stored in React state:

```jsx
const [cart, setCart] = useState([]);
```

- **Add:** `setCart` adds a new shoe or increases the existing shoe's quantity.
- **Decrease:** updates the quantity and removes the item when its quantity reaches zero.
- **Remove:** filters the selected shoe out of the cart.
- **Total:** `reduce()` calculates the total price from each item's price multiplied by its quantity.

## Project structure

```text
React_Shoe_Store/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Note

This is a front-end learning project. Product images are loaded from Unsplash and therefore require an internet connection. The checkout button is a demo only; no payment or order processing is connected.
