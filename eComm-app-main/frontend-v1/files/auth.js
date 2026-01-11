// Auth Module
const Auth = {
    currentUser: null,
    pendingEmail: null, // For OTP verification
    
    // Initialize auth state
    async init() {
        try {
            const response = await API.auth.checkAuth();
            if (response.user) {
                this.currentUser = response.user;
                this.updateUI();
                return true;
            }
        } catch (error) {
            console.log('Not authenticated');
        }
        this.updateUI();
        return false;
    },
    
    // Check if user is logged in
    isLoggedIn() {
        return this.currentUser !== null;
    },
    
    // Get current user
    getUser() {
        return this.currentUser;
    },
    
    // Get user ID
    getUserId() {
        return this.currentUser?._id || this.currentUser?.id;
    },
    
    // Sign up
    async signup(name, email, password) {
        try {
            App.showLoading();
            const response = await API.auth.signup({ name, email, password });
            this.pendingEmail = email;
            App.hideLoading();
            App.showToast('Account created! Please verify your email.', 'success');
            App.navigateTo('otp');
            return response;
        } catch (error) {
            App.hideLoading();
            App.showToast(error.message, 'error');
            throw error;
        }
    },
    
    // Login
    async login(email, password) {
        try {
            App.showLoading();
            const response = await API.auth.login({ email, password });
            
            if (response.token) {
                localStorage.setItem(CONFIG.STORAGE_KEYS.TOKEN, response.token);
            }
            
            this.currentUser = response.user;
            this.updateUI();
            
            App.hideLoading();
            App.showToast('Welcome back!', 'success');
            App.navigateTo('home');
            
            // Load user data
            await Cart.loadCart();
            await Wishlist.loadWishlist();
            
            return response;
        } catch (error) {
            App.hideLoading();
            
            // Check if OTP verification needed
            if (error.message.includes('verify') || error.message.includes('OTP')) {
                this.pendingEmail = email;
                App.showToast('Please verify your email first', 'warning');
                App.navigateTo('otp');
            } else {
                App.showToast(error.message, 'error');
            }
            throw error;
        }
    },
    
    // Verify OTP
    async verifyOtp(otp) {
        try {
            App.showLoading();
            const response = await API.auth.verifyOtp({ 
                email: this.pendingEmail, 
                otp 
            });
            
            if (response.token) {
                localStorage.setItem(CONFIG.STORAGE_KEYS.TOKEN, response.token);
            }
            
            this.currentUser = response.user;
            this.pendingEmail = null;
            this.updateUI();
            
            App.hideLoading();
            App.showToast('Email verified successfully!', 'success');
            App.navigateTo('home');
            
            return response;
        } catch (error) {
            App.hideLoading();
            App.showToast(error.message, 'error');
            throw error;
        }
    },
    
    // Resend OTP
    async resendOtp() {
        try {
            App.showLoading();
            await API.auth.resendOtp({ email: this.pendingEmail });
            App.hideLoading();
            App.showToast('OTP sent to your email', 'success');
        } catch (error) {
            App.hideLoading();
            App.showToast(error.message, 'error');
            throw error;
        }
    },
    
    // Forgot password
    async forgotPassword(email) {
        try {
            App.showLoading();
            await API.auth.forgotPassword(email);
            App.hideLoading();
            App.showToast('Reset link sent to your email', 'success');
        } catch (error) {
            App.hideLoading();
            App.showToast(error.message, 'error');
            throw error;
        }
    },
    
    // Reset password
    async resetPassword(token, password) {
        try {
            App.showLoading();
            await API.auth.resetPassword({ token, password });
            App.hideLoading();
            App.showToast('Password reset successfully!', 'success');
            App.navigateTo('login');
        } catch (error) {
            App.hideLoading();
            App.showToast(error.message, 'error');
            throw error;
        }
    },
    
    // Logout
    async logout() {
        try {
            await API.auth.logout();
        } catch (error) {
            console.log('Logout error:', error);
        }
        
        localStorage.removeItem(CONFIG.STORAGE_KEYS.TOKEN);
        this.currentUser = null;
        this.updateUI();
        
        // Clear cart and wishlist
        Cart.items = [];
        Wishlist.items = [];
        Cart.updateCartCount();
        Wishlist.updateWishlistCount();
        
        App.showToast('Logged out successfully', 'success');
        App.navigateTo('home');
    },
    
    // Update UI based on auth state
    updateUI() {
        const userDropdown = document.getElementById('userDropdown');
        
        if (this.isLoggedIn()) {
            userDropdown.innerHTML = `
                <a href="#" data-page="profile">
                    <i class="fas fa-user"></i>
                    My Profile
                </a>
                <a href="#" data-page="orders">
                    <i class="fas fa-box"></i>
                    My Orders
                </a>
                <a href="#" data-page="wishlist">
                    <i class="fas fa-heart"></i>
                    Wishlist
                </a>
                <button id="logoutBtn">
                    <i class="fas fa-sign-out-alt"></i>
                    Logout
                </button>
            `;
            
            // Add logout listener
            document.getElementById('logoutBtn')?.addEventListener('click', () => {
                this.logout();
            });
            
            // Update profile name
            const profileName = document.getElementById('profileName');
            const profileEmail = document.getElementById('profileEmail');
            if (profileName) profileName.textContent = this.currentUser.name;
            if (profileEmail) profileEmail.textContent = this.currentUser.email;
        } else {
            userDropdown.innerHTML = `
                <a href="#" data-page="login">
                    <i class="fas fa-sign-in-alt"></i>
                    Sign In
                </a>
                <a href="#" data-page="signup">
                    <i class="fas fa-user-plus"></i>
                    Sign Up
                </a>
            `;
        }
        
        // Add navigation listeners
        userDropdown.querySelectorAll('[data-page]').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                App.navigateTo(el.dataset.page);
                userDropdown.classList.remove('active');
            });
        });
    },
    
    // Setup auth forms
    setupForms() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        loginForm?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            await this.login(email, password);
        });
        
        // Signup form
        const signupForm = document.getElementById('signupForm');
        signupForm?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            
            if (password !== confirmPassword) {
                App.showToast('Passwords do not match', 'error');
                return;
            }
            
            await this.signup(name, email, password);
        });
        
        // OTP form
        const otpForm = document.getElementById('otpForm');
        otpForm?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const inputs = document.querySelectorAll('.otp-input');
            const otp = Array.from(inputs).map(i => i.value).join('');
            await this.verifyOtp(otp);
        });
        
        // OTP input handling
        const otpInputs = document.querySelectorAll('.otp-input');
        otpInputs.forEach((input, index) => {
            input.addEventListener('input', (e) => {
                if (e.target.value && index < otpInputs.length - 1) {
                    otpInputs[index + 1].focus();
                }
            });
            
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !e.target.value && index > 0) {
                    otpInputs[index - 1].focus();
                }
            });
        });
        
        // Resend OTP
        document.getElementById('resendOtpBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.resendOtp();
        });
        
        // Forgot password form
        const forgotForm = document.getElementById('forgotPasswordForm');
        forgotForm?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('forgotEmail').value;
            await this.forgotPassword(email);
        });
        
        // Reset password form
        const resetForm = document.getElementById('resetPasswordForm');
        resetForm?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const password = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmNewPassword').value;
            
            if (password !== confirmPassword) {
                App.showToast('Passwords do not match', 'error');
                return;
            }
            
            // Get token from URL
            const urlParams = new URLSearchParams(window.location.search);
            const token = urlParams.get('token');
            
            await this.resetPassword(token, password);
        });
        
        // Password visibility toggle
        document.querySelectorAll('.toggle-password').forEach(btn => {
            btn.addEventListener('click', () => {
                const input = btn.previousElementSibling;
                const icon = btn.querySelector('i');
                
                if (input.type === 'password') {
                    input.type = 'text';
                    icon.classList.replace('fa-eye', 'fa-eye-slash');
                } else {
                    input.type = 'password';
                    icon.classList.replace('fa-eye-slash', 'fa-eye');
                }
            });
        });
    },
    
    // Require auth (redirect to login if not authenticated)
    requireAuth() {
        if (!this.isLoggedIn()) {
            App.showToast('Please login to continue', 'warning');
            App.navigateTo('login');
            return false;
        }
        return true;
    }
};
