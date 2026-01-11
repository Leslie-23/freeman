// API Configuration
const CONFIG = {
    // Change this to your actual API base URL
    API_BASE_URL: 'http://localhost:5000/api',
    
    // Endpoints
    ENDPOINTS: {
        // Auth
        SIGNUP: '/auth/signup',
        LOGIN: '/auth/login',
        VERIFY_OTP: '/auth/verify-otp',
        RESEND_OTP: '/auth/resend-otp',
        FORGOT_PASSWORD: '/auth/forgot-password',
        RESET_PASSWORD: '/auth/reset-password',
        CHECK_AUTH: '/auth/check-auth',
        LOGOUT: '/auth/logout',
        
        // User
        USER: '/users',
        
        // Products
        PRODUCTS: '/products',
        
        // Categories
        CATEGORIES: '/categories',
        
        // Brands
        BRANDS: '/brands',
        
        // Cart
        CART: '/cart',
        
        // Wishlist
        WISHLIST: '/wishlist',
        
        // Orders
        ORDERS: '/orders',
        
        // Addresses
        ADDRESSES: '/addresses',
        
        // Reviews
        REVIEWS: '/reviews',
        
        // Payments
        PAYMENTS: '/payments'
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
    
    // Currency
    CURRENCY: 'GHS',
    CURRENCY_SYMBOL: '₵'
};

// Freeze config to prevent modifications
Object.freeze(CONFIG);
Object.freeze(CONFIG.ENDPOINTS);
Object.freeze(CONFIG.STORAGE_KEYS);
