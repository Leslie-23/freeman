# ShopHub - E-Commerce Frontend

A complete, responsive e-commerce frontend built with vanilla HTML, CSS, and JavaScript. Designed to work seamlessly with a Node.js/Express backend API.

![ShopHub](https://img.shields.io/badge/ShopHub-E--Commerce-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## 📋 Table of Contents

- [Features](#-features)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Configuration](#-configuration)
- [API Endpoints](#-api-endpoints)
- [Pages & Components](#-pages--components)
- [JavaScript Modules](#-javascript-modules)
- [Customization](#-customization)
- [Mobile Money Integration](#-mobile-money-integration)
- [Browser Support](#-browser-support)
- [License](#-license)

---

## ✨ Features

### Authentication
- User registration with email verification
- Login with remember me option
- OTP verification system
- Password reset via email
- Session management with JWT tokens

### Products
- Product listing with grid view
- Advanced filtering (category, brand, price range)
- Sorting (price, name, newest)
- Search functionality
- Product detail pages with image gallery
- Customer reviews and ratings

### Shopping Experience
- Shopping cart with quantity management
- Wishlist functionality
- Real-time cart/wishlist count badges
- Persistent cart (localStorage + API sync)

### Checkout
- Multi-step checkout process
- Address management (add, edit, delete)
- Multiple payment methods:
  - Credit/Debit cards
  - Mobile Money (MTN, Telecel, AirtelTigo)
  - Cash on Delivery
- Order summary with tax calculation

### User Profile
- Profile information management
- Address book
- Saved payment methods
- Order history with status tracking
- Reorder functionality

### UI/UX
- Fully responsive design
- Mobile-friendly navigation
- Toast notifications
- Loading states
- Empty state handling
- Modal dialogs
- Smooth animations

---

## 📁 Project Structure

```
shophub/
├── index.html              # Main HTML file (Single Page Application)
├── README.md               # This documentation
├── css/
│   └── styles.css          # Complete stylesheet
└── js/
    ├── config.js           # Configuration & API endpoints
    ├── api.js              # API service module
    ├── auth.js             # Authentication module
    ├── products.js         # Products, categories, brands
    ├── cart.js             # Shopping cart functionality
    ├── wishlist.js         # Wishlist management
    ├── orders.js           # Orders & checkout
    ├── profile.js          # User profile management
    └── app.js              # Main application controller
```

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser
- Backend API server running (Node.js/Express)

### Installation

1. **Clone or download** the frontend files

2. **Configure the API endpoint** in `js/config.js`:
   ```javascript
   const CONFIG = {
       API_BASE_URL: 'http://localhost:5000/api',
       // ... other settings
   };
   ```

3. **Serve the files** using any web server:

   Using Python:
   ```bash
   python -m http.server 3000
   ```

   Using Node.js (http-server):
   ```bash
   npx http-server -p 3000
   ```

   Using VS Code Live Server:
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

4. **Open in browser**: `http://localhost:3000`

---

## ⚙️ Configuration

Edit `js/config.js` to customize the application:

```javascript
const CONFIG = {
    // Backend API URL
    API_BASE_URL: 'http://localhost:5000/api',
    
    // API Endpoints (match your backend routes)
    ENDPOINTS: {
        SIGNUP: '/auth/signup',
        LOGIN: '/auth/login',
        VERIFY_OTP: '/auth/verify-otp',
        // ... see full list in config.js
    },
    
    // Local Storage Keys
    STORAGE_KEYS: {
        USER: 'shop_user',
        TOKEN: 'shop_token',
        CART: 'shop_cart',
        WISHLIST: 'shop_wishlist'
    },
    
    // Pagination
    ITEMS_PER_PAGE: 12,
    
    // Currency (Ghana Cedis)
    CURRENCY: 'GHS',
    CURRENCY_SYMBOL: '₵'
};
```

---

## 🔌 API Endpoints

The frontend expects the following API endpoints:

### Authentication (`/auth`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/signup` | Register new user |
| POST | `/auth/login` | User login |
| POST | `/auth/verify-otp` | Verify email OTP |
| POST | `/auth/resend-otp` | Resend OTP code |
| POST | `/auth/forgot-password` | Request password reset |
| POST | `/auth/reset-password` | Reset password with token |
| GET | `/auth/check-auth` | Verify authentication status |
| GET | `/auth/logout` | Logout user |

### Users (`/users`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users/:id` | Get user by ID |
| PATCH | `/users/:id` | Update user profile |

### Products (`/products`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product by ID |
| POST | `/products` | Create product (admin) |
| PATCH | `/products/:id` | Update product (admin) |
| DELETE | `/products/:id` | Delete product (admin) |
| PATCH | `/products/undelete/:id` | Restore product (admin) |

### Categories (`/categories`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/categories` | Get all categories |

### Brands (`/brands`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/brands` | Get all brands |

### Cart (`/cart`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/cart/user/:id` | Get user's cart |
| POST | `/cart` | Add item to cart |
| PATCH | `/cart/:id` | Update cart item |
| DELETE | `/cart/:id` | Remove cart item |
| DELETE | `/cart/user/:id` | Clear user's cart |

### Wishlist (`/wishlist`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/wishlist/user/:id` | Get user's wishlist |
| POST | `/wishlist` | Add to wishlist |
| PATCH | `/wishlist/:id` | Update wishlist item |
| DELETE | `/wishlist/:id` | Remove from wishlist |

### Orders (`/orders`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/orders` | Get all orders (admin) |
| GET | `/orders/user/:id` | Get user's orders |
| POST | `/orders` | Create new order |
| PATCH | `/orders/:id` | Update order status |

### Addresses (`/addresses`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/addresses/user/:id` | Get user's addresses |
| POST | `/addresses` | Add new address |
| PATCH | `/addresses/:id` | Update address |
| DELETE | `/addresses/:id` | Delete address |

### Reviews (`/reviews`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/reviews/product/:id` | Get product reviews |
| POST | `/reviews` | Add review |
| PATCH | `/reviews/:id` | Update review |
| DELETE | `/reviews/:id` | Delete review |

### Payments (`/payments`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/payments/user/:userId` | Get user's payment methods |
| POST | `/payments` | Add payment method |
| PATCH | `/payments/:id` | Update payment method |
| DELETE | `/payments/:id` | Delete payment method |

---

## 📄 Pages & Components

### Public Pages
| Page | Route | Description |
|------|-------|-------------|
| Home | `#home` | Landing page with featured products |
| Products | `#products` | Product listing with filters |
| Product Detail | `#product-detail/:id` | Single product view |
| Categories | `#categories` | All categories grid |
| Login | `#login` | User login form |
| Sign Up | `#signup` | Registration form |
| Forgot Password | `#forgot-password` | Password reset request |
| Reset Password | `#reset-password` | New password form |
| OTP Verification | `#otp` | Email verification |

### Protected Pages (Require Authentication)
| Page | Route | Description |
|------|-------|-------------|
| Cart | `#cart` | Shopping cart |
| Checkout | `#checkout` | Checkout process |
| Wishlist | `#wishlist` | Saved items |
| Orders | `#orders` | Order history |
| Profile | `#profile` | User account management |

### Components
- **Header**: Logo, search bar, navigation, cart/wishlist icons
- **Mobile Navigation**: Responsive hamburger menu
- **Product Cards**: Image, badges, quick actions, pricing
- **Modals**: Address form, payment method form
- **Toast Notifications**: Success, error, warning, info
- **Loading Overlay**: Full-screen spinner
- **Empty States**: Illustrated placeholders
- **Footer**: Links, contact info, social media

---

## 📦 JavaScript Modules

### `config.js`
Application configuration including API URLs, endpoints, storage keys, and constants.

### `api.js`
Centralized API service with methods for all HTTP requests:
```javascript
// Usage examples
await API.auth.login({ email, password });
await API.products.getAll({ category: '123' });
await API.cart.create({ user: userId, product: productId, quantity: 1 });
```

### `auth.js`
Authentication handling:
- Login/Logout
- Registration
- OTP verification
- Password reset
- Session management
- UI updates based on auth state

### `products.js`
Product management:
- Load and display products
- Category/brand filtering
- Price range filtering
- Search functionality
- Sorting options
- Product detail view
- Reviews system

### `cart.js`
Shopping cart:
- Add/remove items
- Update quantities
- Calculate totals (subtotal, shipping, tax)
- Sync with API and localStorage
- Cart badge updates

### `wishlist.js`
Wishlist functionality:
- Add/remove products
- Toggle wishlist status
- Sync with API and localStorage
- Move to cart

### `orders.js`
Order management:
- Checkout process
- Address selection
- Payment method selection
- Order placement
- Order history display
- Reorder functionality

### `profile.js`
User profile:
- Profile information editing
- Address management (CRUD)
- Payment methods management
- Order history in profile

### `app.js`
Main application controller:
- SPA routing (hash-based)
- Page navigation
- Module initialization
- Toast notifications
- Loading states
- Utility functions

---

## 🎨 Customization

### Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary: #2563eb;        /* Main brand color */
    --primary-dark: #1d4ed8;   /* Darker shade */
    --primary-light: #3b82f6;  /* Lighter shade */
    --secondary: #64748b;      /* Secondary color */
    --success: #10b981;        /* Success messages */
    --warning: #f59e0b;        /* Warning messages */
    --danger: #ef4444;         /* Error/danger */
    /* ... more variables */
}
```

### Currency
Update in `js/config.js`:
```javascript
CURRENCY: 'USD',
CURRENCY_SYMBOL: '$'
```

### Pagination
```javascript
ITEMS_PER_PAGE: 12  // Products per page
```

### Adding New Pages
1. Add HTML section in `index.html`:
   ```html
   <section id="newPage" class="page">
       <!-- Page content -->
   </section>
   ```

2. Register route in `app.js`:
   ```javascript
   const pageMap = {
       // ...existing pages
       'new-page': 'newPage'
   };
   ```

3. Add navigation link:
   ```html
   <a href="#" data-page="new-page">New Page</a>
   ```

---

## 💳 Mobile Money Integration

The checkout supports Ghana's major mobile money providers:

| Provider | Value | Description |
|----------|-------|-------------|
| MTN Mobile Money | `mtn` | MTN Ghana |
| Telecel Cash | `telecel` | Telecel Ghana |
| AirtelTigo Money | `airteltigo` | AirtelTigo Ghana |

### Payment Flow
1. User selects "Mobile Money" at checkout
2. Chooses provider from dropdown
3. Enters mobile number
4. Order is created with payment method details
5. Backend handles actual payment processing

---

## 🌐 Browser Support

| Browser | Supported |
|---------|-----------|
| Chrome | ✅ Latest |
| Firefox | ✅ Latest |
| Safari | ✅ Latest |
| Edge | ✅ Latest |
| Opera | ✅ Latest |
| IE 11 | ❌ Not supported |

---

## 📱 Responsive Breakpoints

| Breakpoint | Target |
|------------|--------|
| `> 1024px` | Desktop |
| `768px - 1024px` | Tablet |
| `480px - 768px` | Mobile landscape |
| `< 480px` | Mobile portrait |

---

## 🧪 Demo Mode

When the API is unavailable, the frontend automatically loads mock data for demonstration:
- 6 sample products
- 6 sample categories
- 5 sample brands

This allows testing the UI without a running backend.

---

## 📝 Expected API Response Format

The frontend expects API responses in this format:

```javascript
// Success response
{
    "success": true,
    "data": { /* resource data */ }
}

// Or direct data
{
    "_id": "123",
    "name": "Product Name",
    // ... fields
}

// Error response
{
    "success": false,
    "message": "Error description"
}
```

---

## 🔐 Authentication Flow

1. **Registration**: User signs up → OTP sent to email
2. **OTP Verification**: User enters OTP → Account activated
3. **Login**: User logs in → JWT token stored
4. **Protected Routes**: Token sent with each API request
5. **Logout**: Token cleared → Session ended

Token is stored in `localStorage` and sent as:
```
Authorization: Bearer <token>
```

---

## 📊 Order Status Values

| Status | Badge Color | Description |
|--------|-------------|-------------|
| `pending` | Yellow | Order placed, awaiting processing |
| `processing` | Blue | Order being prepared |
| `shipped` | Green | Order dispatched |
| `delivered` | Green | Order completed |
| `cancelled` | Red | Order cancelled |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

Built with ❤️ for modern e-commerce experiences.

---

## 🆘 Support

For issues or questions:
1. Check existing documentation
2. Review API endpoint configurations
3. Ensure backend is running and accessible
4. Check browser console for errors

---

**Happy Selling! 🛒**