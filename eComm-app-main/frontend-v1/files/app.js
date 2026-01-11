// Main App Module
const App = {
    currentPage: 'home',
    
    // Initialize the application
    async init() {
        // Setup navigation
        this.setupNavigation();
        
        // Setup mobile menu
        this.setupMobileMenu();
        
        // Setup user menu
        this.setupUserMenu();
        
        // Initialize auth
        await Auth.init();
        Auth.setupForms();
        
        // Initialize modules
        await Products.init();
        Products.setupReviewForm();
        await Cart.init();
        Cart.setup();
        await Wishlist.init();
        await Orders.init();
        await Profile.init();
        
        // Handle initial route
        this.handleRoute();
        
        // Listen for hash changes
        window.addEventListener('hashchange', () => this.handleRoute());
        
        console.log('ShopHub initialized!');
    },
    
    // Setup navigation
    setupNavigation() {
        document.querySelectorAll('[data-page]').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateTo(el.dataset.page);
            });
        });
    },
    
    // Setup mobile menu
    setupMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileNav = document.getElementById('mobileNav');
        
        mobileMenuBtn?.addEventListener('click', () => {
            mobileNav?.classList.toggle('active');
        });
        
        // Close mobile nav when clicking a link
        mobileNav?.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
            });
        });
    },
    
    // Setup user dropdown menu
    setupUserMenu() {
        const userMenuBtn = document.getElementById('userMenuBtn');
        const userDropdown = document.getElementById('userDropdown');
        
        userMenuBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            userDropdown?.classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.user-menu')) {
                userDropdown?.classList.remove('active');
            }
        });
    },
    
    // Navigate to a page
    navigateTo(page) {
        window.location.hash = page;
    },
    
    // Handle route changes
    handleRoute() {
        const hash = window.location.hash.slice(1) || 'home';
        const [page, param] = hash.split('/');
        
        this.showPage(page, param);
    },
    
    // Show a specific page
    async showPage(pageName, param) {
        // Map page names to page IDs
        const pageMap = {
            'home': 'homePage',
            'products': 'productsPage',
            'product-detail': 'productDetailPage',
            'categories': 'categoriesPage',
            'cart': 'cartPage',
            'checkout': 'checkoutPage',
            'wishlist': 'wishlistPage',
            'orders': 'ordersPage',
            'profile': 'profilePage',
            'login': 'loginPage',
            'signup': 'signupPage',
            'otp': 'otpPage',
            'forgot-password': 'forgotPasswordPage',
            'reset-password': 'resetPasswordPage'
        };
        
        const pageId = pageMap[pageName] || 'homePage';
        
        // Protected pages
        const protectedPages = ['checkout', 'orders', 'profile'];
        if (protectedPages.includes(pageName) && !Auth.isLoggedIn()) {
            this.showToast('Please login to continue', 'warning');
            this.navigateTo('login');
            return;
        }
        
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // Show target page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        // Run page-specific logic
        switch (pageName) {
            case 'products':
                Products.renderProducts();
                break;
            case 'product-detail':
                if (param) {
                    await Products.viewProduct(param);
                }
                break;
            case 'cart':
                Cart.renderCartPage();
                break;
            case 'checkout':
                await Orders.loadCheckoutData();
                break;
            case 'wishlist':
                Wishlist.renderWishlistPage();
                break;
            case 'orders':
                await Orders.loadOrders();
                Orders.renderOrdersPage();
                break;
            case 'profile':
                await Profile.loadProfileData();
                break;
        }
        
        this.currentPage = pageName;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    
    // Show toast notification
    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="${icons[type]}"></i>
            <span class="toast-message">${message}</span>
            <button class="toast-close">&times;</button>
        `;
        
        container.appendChild(toast);
        
        // Close button
        toast.querySelector('.toast-close')?.addEventListener('click', () => {
            toast.remove();
        });
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            toast.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    },
    
    // Show loading overlay
    showLoading() {
        document.getElementById('loadingOverlay')?.classList.add('active');
    },
    
    // Hide loading overlay
    hideLoading() {
        document.getElementById('loadingOverlay')?.classList.remove('active');
    },
    
    // Format currency
    formatCurrency(amount) {
        return `${CONFIG.CURRENCY_SYMBOL}${amount.toLocaleString()}`;
    },
    
    // Format date
    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
