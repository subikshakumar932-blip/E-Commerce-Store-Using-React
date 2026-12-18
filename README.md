🛍️ ShopEase – E-Commerce Storefront

ShopEase is a responsive and user-friendly E-Commerce Storefront built using React. It allows users to browse products, view product details, search and filter products, manage their shopping cart, and complete a demo checkout.

Product information is fetched from the Fake Store API, and prices are displayed in Indian Rupees (INR).

✨ Features

- **Product Listing:** Fetch and display products dynamically from the Fake Store API.
- **Product Details:** View individual product information, images, descriptions, and ratings.
- **Search Products:** Search products by name.
- **Category Filter:** Filter products based on categories.
- **Sorting:** Sort products by price and other options.
- **Shopping Cart:** Add products, increase or decrease quantities, and remove items.
- **Cart Badge:** Display the total number of items in the navbar.
- **Wishlist:** Save and manage favorite products.
- **Price Conversion:** Display product prices in Indian Rupees (₹).
- **Local Storage:** Persist cart, wishlist, and theme preferences.
- **Dark Mode:** Switch between light and dark themes.
- **Checkout:** Complete a demo order using customer details.
- **Responsive Design:** Works on desktop, tablet, and mobile devices.
- **404 Page:** Display a custom page for invalid routes.

🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router DOM
- Fake Store API
- Browser Local Storage
- Vite

🌐 API Used

**Fake Store API**

https://fakestoreapi.com/

API Endpoints:

- Get all products: `https://fakestoreapi.com/products`
- Get single product: `https://fakestoreapi.com/products/1`
- Get categories: `https://fakestoreapi.com/products/categories`

📁 Project Structure

```text
store/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   └── Loader.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Wishlist.jsx
│   │   ├── Checkout.jsx
│   │   └── NotFound.jsx
│   │
│   ├── context/
│   │   └── CartContext.jsx
│   │
│   ├── utils/
│   │   └── currency.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── package.json
└── README.md
```

⚙️ Installation and Setup

1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the Project Folder

```bash
cd store
```

3. Install Dependencies

```bash
npm install
```

4. Start the Development Server

```bash
npm run dev
```

5. Open in Browser

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

💰 Currency Conversion

The Fake Store API provides product prices in US Dollars (USD).

ShopEase converts the displayed prices into Indian Rupees (INR) using a sample exchange rate.

- Currency: Indian Rupee (₹)
- Sample conversion rate: 1 USD = ₹92.15

The conversion rate is configurable in `src/utils/currency.js`.

**Note:** This is a display-only conversion. It does not process real payments.


🚀 Future Enhancements

- User authentication and registration
- Backend integration
- Database connectivity
- Real payment gateway integration
- Order history
- Product reviews and ratings

