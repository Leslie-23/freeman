// API Service Module
const API = {
    // Generic fetch wrapper with error handling
    async request(endpoint, options = {}) {
        const url = `${CONFIG.API_BASE_URL}${endpoint}`;
        
        const defaultHeaders = {
            'Content-Type': 'application/json'
        };
        
        // Add auth token if exists
        const token = localStorage.getItem(CONFIG.STORAGE_KEYS.TOKEN);
        if (token) {
            defaultHeaders['Authorization'] = `Bearer ${token}`;
        }
        
        const config = {
            ...options,
            headers: {
                ...defaultHeaders,
                ...options.headers
            },
            credentials: 'include' // Include cookies
        };
        
        try {
            const response = await fetch(url, config);
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || 'Something went wrong');
            }
            
            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },
    
    // GET request
    get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    },
    
    // POST request
    post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    
    // PATCH request
    patch(endpoint, data) {
        return this.request(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(data)
        });
    },
    
    // DELETE request
    delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    },
    
    // ========================================
    // Auth API
    // ========================================
    auth: {
        signup(userData) {
            return API.post(CONFIG.ENDPOINTS.SIGNUP, userData);
        },
        
        login(credentials) {
            return API.post(CONFIG.ENDPOINTS.LOGIN, credentials);
        },
        
        verifyOtp(data) {
            return API.post(CONFIG.ENDPOINTS.VERIFY_OTP, data);
        },
        
        resendOtp(data) {
            return API.post(CONFIG.ENDPOINTS.RESEND_OTP, data);
        },
        
        forgotPassword(email) {
            return API.post(CONFIG.ENDPOINTS.FORGOT_PASSWORD, { email });
        },
        
        resetPassword(data) {
            return API.post(CONFIG.ENDPOINTS.RESET_PASSWORD, data);
        },
        
        checkAuth() {
            return API.get(CONFIG.ENDPOINTS.CHECK_AUTH);
        },
        
        logout() {
            return API.get(CONFIG.ENDPOINTS.LOGOUT);
        }
    },
    
    // ========================================
    // User API
    // ========================================
    user: {
        getById(id) {
            return API.get(`${CONFIG.ENDPOINTS.USER}/${id}`);
        },
        
        update(id, data) {
            return API.patch(`${CONFIG.ENDPOINTS.USER}/${id}`, data);
        }
    },
    
    // ========================================
    // Products API
    // ========================================
    products: {
        getAll(params = {}) {
            const queryString = new URLSearchParams(params).toString();
            const endpoint = queryString 
                ? `${CONFIG.ENDPOINTS.PRODUCTS}?${queryString}` 
                : CONFIG.ENDPOINTS.PRODUCTS;
            return API.get(endpoint);
        },
        
        getById(id) {
            return API.get(`${CONFIG.ENDPOINTS.PRODUCTS}/${id}`);
        },
        
        create(data) {
            return API.post(CONFIG.ENDPOINTS.PRODUCTS, data);
        },
        
        update(id, data) {
            return API.patch(`${CONFIG.ENDPOINTS.PRODUCTS}/${id}`, data);
        },
        
        delete(id) {
            return API.delete(`${CONFIG.ENDPOINTS.PRODUCTS}/${id}`);
        },
        
        undelete(id) {
            return API.patch(`${CONFIG.ENDPOINTS.PRODUCTS}/undelete/${id}`);
        }
    },
    
    // ========================================
    // Categories API
    // ========================================
    categories: {
        getAll() {
            return API.get(CONFIG.ENDPOINTS.CATEGORIES);
        }
    },
    
    // ========================================
    // Brands API
    // ========================================
    brands: {
        getAll() {
            return API.get(CONFIG.ENDPOINTS.BRANDS);
        }
    },
    
    // ========================================
    // Cart API
    // ========================================
    cart: {
        getByUserId(userId) {
            return API.get(`${CONFIG.ENDPOINTS.CART}/user/${userId}`);
        },
        
        create(data) {
            return API.post(CONFIG.ENDPOINTS.CART, data);
        },
        
        update(id, data) {
            return API.patch(`${CONFIG.ENDPOINTS.CART}/${id}`, data);
        },
        
        delete(id) {
            return API.delete(`${CONFIG.ENDPOINTS.CART}/${id}`);
        },
        
        clearByUserId(userId) {
            return API.delete(`${CONFIG.ENDPOINTS.CART}/user/${userId}`);
        }
    },
    
    // ========================================
    // Wishlist API
    // ========================================
    wishlist: {
        getByUserId(userId) {
            return API.get(`${CONFIG.ENDPOINTS.WISHLIST}/user/${userId}`);
        },
        
        create(data) {
            return API.post(CONFIG.ENDPOINTS.WISHLIST, data);
        },
        
        update(id, data) {
            return API.patch(`${CONFIG.ENDPOINTS.WISHLIST}/${id}`, data);
        },
        
        delete(id) {
            return API.delete(`${CONFIG.ENDPOINTS.WISHLIST}/${id}`);
        }
    },
    
    // ========================================
    // Orders API
    // ========================================
    orders: {
        getAll(params = {}) {
            const queryString = new URLSearchParams(params).toString();
            const endpoint = queryString 
                ? `${CONFIG.ENDPOINTS.ORDERS}?${queryString}` 
                : CONFIG.ENDPOINTS.ORDERS;
            return API.get(endpoint);
        },
        
        getByUserId(userId) {
            return API.get(`${CONFIG.ENDPOINTS.ORDERS}/user/${userId}`);
        },
        
        create(data) {
            return API.post(CONFIG.ENDPOINTS.ORDERS, data);
        },
        
        update(id, data) {
            return API.patch(`${CONFIG.ENDPOINTS.ORDERS}/${id}`, data);
        }
    },
    
    // ========================================
    // Addresses API
    // ========================================
    addresses: {
        getByUserId(userId) {
            return API.get(`${CONFIG.ENDPOINTS.ADDRESSES}/user/${userId}`);
        },
        
        create(data) {
            return API.post(CONFIG.ENDPOINTS.ADDRESSES, data);
        },
        
        update(id, data) {
            return API.patch(`${CONFIG.ENDPOINTS.ADDRESSES}/${id}`, data);
        },
        
        delete(id) {
            return API.delete(`${CONFIG.ENDPOINTS.ADDRESSES}/${id}`);
        }
    },
    
    // ========================================
    // Reviews API
    // ========================================
    reviews: {
        getByProductId(productId) {
            return API.get(`${CONFIG.ENDPOINTS.REVIEWS}/product/${productId}`);
        },
        
        create(data) {
            return API.post(CONFIG.ENDPOINTS.REVIEWS, data);
        },
        
        update(id, data) {
            return API.patch(`${CONFIG.ENDPOINTS.REVIEWS}/${id}`, data);
        },
        
        delete(id) {
            return API.delete(`${CONFIG.ENDPOINTS.REVIEWS}/${id}`);
        }
    },
    
    // ========================================
    // Payments API
    // ========================================
    payments: {
        getByUserId(userId) {
            return API.get(`${CONFIG.ENDPOINTS.PAYMENTS}/user/${userId}`);
        },
        
        create(data) {
            return API.post(CONFIG.ENDPOINTS.PAYMENTS, data);
        },
        
        update(id, data) {
            return API.patch(`${CONFIG.ENDPOINTS.PAYMENTS}/${id}`, data);
        },
        
        delete(id) {
            return API.delete(`${CONFIG.ENDPOINTS.PAYMENTS}/${id}`);
        }
    }
};
