// Profile Module
const Profile = {
    addresses: [],
    payments: [],
    
    // Initialize profile
    async init() {
        this.setupProfileTabs();
        this.setupModals();
    },
    
    // Load profile data
    async loadProfileData() {
        if (!Auth.isLoggedIn()) return;
        
        const user = Auth.getUser();
        
        // Update profile form
        document.getElementById('profileFullName').value = user.name || '';
        document.getElementById('profileEmailInput').value = user.email || '';
        document.getElementById('profilePhone').value = user.phone || '';
        
        // Load addresses
        await this.loadAddresses();
        
        // Load payment methods
        await this.loadPayments();
        
        // Load orders
        await Orders.loadOrders();
        this.renderProfileOrders();
    },
    
    // Setup profile tabs
    setupProfileTabs() {
        document.querySelectorAll('.profile-nav a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const tabId = link.dataset.tab;
                
                // Update active link
                document.querySelectorAll('.profile-nav a').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Show tab content
                document.querySelectorAll('.profile-tab').forEach(tab => tab.classList.remove('active'));
                document.getElementById(tabId)?.classList.add('active');
            });
        });
        
        // Profile form submission
        document.getElementById('profileForm')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.updateProfile();
        });
        
        // Add address button
        document.getElementById('addAddressBtn')?.addEventListener('click', () => {
            this.openAddressModal();
        });
        
        // Add payment button
        document.getElementById('addPaymentBtn')?.addEventListener('click', () => {
            this.openPaymentModal();
        });
    },
    
    // Update profile
    async updateProfile() {
        const data = {
            name: document.getElementById('profileFullName').value,
            phone: document.getElementById('profilePhone').value
        };
        
        try {
            App.showLoading();
            await API.user.update(Auth.getUserId(), data);
            Auth.currentUser = { ...Auth.currentUser, ...data };
            Auth.updateUI();
            App.hideLoading();
            App.showToast('Profile updated!', 'success');
        } catch (error) {
            App.hideLoading();
            App.showToast(error.message, 'error');
        }
    },
    
    // Load addresses
    async loadAddresses() {
        try {
            const response = await API.addresses.getByUserId(Auth.getUserId());
            this.addresses = response.data || response || [];
            this.renderAddresses();
        } catch (error) {
            console.error('Error loading addresses:', error);
            this.addresses = [];
            this.renderAddresses();
        }
    },
    
    // Render addresses
    renderAddresses() {
        const container = document.getElementById('addressesList');
        if (!container) return;
        
        if (this.addresses.length === 0) {
            container.innerHTML = '<p>No saved addresses yet.</p>';
            return;
        }
        
        container.innerHTML = this.addresses.map(addr => `
            <div class="address-card" data-address-id="${addr._id}">
                <p class="address-label">${addr.label || 'Address'}</p>
                <p class="address-text">
                    ${addr.street}<br>
                    ${addr.city}, ${addr.state} ${addr.postalCode}<br>
                    ${addr.country}<br>
                    Phone: ${addr.phone}
                </p>
                <div class="address-actions" style="margin-top: 12px;">
                    <button class="btn btn-sm btn-secondary edit-address">Edit</button>
                    <button class="btn btn-sm btn-danger delete-address">Delete</button>
                </div>
            </div>
        `).join('');
        
        // Setup edit/delete buttons
        container.querySelectorAll('.address-card').forEach(card => {
            const addressId = card.dataset.addressId;
            
            card.querySelector('.edit-address')?.addEventListener('click', () => {
                const address = this.addresses.find(a => a._id === addressId);
                this.openAddressModal(address);
            });
            
            card.querySelector('.delete-address')?.addEventListener('click', async () => {
                if (confirm('Delete this address?')) {
                    await this.deleteAddress(addressId);
                }
            });
        });
    },
    
    // Delete address
    async deleteAddress(addressId) {
        try {
            await API.addresses.delete(addressId);
            App.showToast('Address deleted', 'success');
            await this.loadAddresses();
        } catch (error) {
            App.showToast(error.message, 'error');
        }
    },
    
    // Load payment methods
    async loadPayments() {
        try {
            const response = await API.payments.getByUserId(Auth.getUserId());
            this.payments = response.data || response || [];
            this.renderPayments();
        } catch (error) {
            console.error('Error loading payments:', error);
            this.payments = [];
            this.renderPayments();
        }
    },
    
    // Render payment methods
    renderPayments() {
        const container = document.getElementById('paymentMethodsList');
        if (!container) return;
        
        if (this.payments.length === 0) {
            container.innerHTML = '<p>No saved payment methods yet.</p>';
            return;
        }
        
        container.innerHTML = this.payments.map(payment => `
            <div class="address-card" data-payment-id="${payment._id}">
                ${payment.type === 'card' ? `
                    <p class="address-label"><i class="fas fa-credit-card"></i> Card ending in ${payment.lastFour || '****'}</p>
                    <p class="address-text">Expires: ${payment.expiry || 'N/A'}</p>
                ` : `
                    <p class="address-label"><i class="fas fa-mobile-alt"></i> ${payment.provider || 'Mobile Money'}</p>
                    <p class="address-text">${payment.phone || ''}</p>
                `}
                <div class="address-actions" style="margin-top: 12px;">
                    <button class="btn btn-sm btn-danger delete-payment">Delete</button>
                </div>
            </div>
        `).join('');
        
        // Setup delete buttons
        container.querySelectorAll('.delete-payment').forEach(btn => {
            const card = btn.closest('[data-payment-id]');
            btn.addEventListener('click', async () => {
                if (confirm('Delete this payment method?')) {
                    await this.deletePayment(card.dataset.paymentId);
                }
            });
        });
    },
    
    // Delete payment method
    async deletePayment(paymentId) {
        try {
            await API.payments.delete(paymentId);
            App.showToast('Payment method deleted', 'success');
            await this.loadPayments();
        } catch (error) {
            App.showToast(error.message, 'error');
        }
    },
    
    // Render profile orders
    renderProfileOrders() {
        const container = document.getElementById('profileOrdersList');
        if (!container) return;
        
        if (Orders.orders.length === 0) {
            container.innerHTML = '<p>No orders yet.</p>';
            return;
        }
        
        // Show recent orders
        const recentOrders = Orders.orders.slice(0, 5);
        
        container.innerHTML = recentOrders.map(order => `
            <div class="order-card">
                <div class="order-header">
                    <span class="order-id">Order #${order._id?.slice(-8) || order.id}</span>
                    <span class="order-status ${order.status?.toLowerCase()}">${order.status || 'Pending'}</span>
                </div>
                <p style="padding: 12px;">
                    ${order.items?.length || 0} items • ${CONFIG.CURRENCY_SYMBOL}${(order.total || 0).toLocaleString()}
                </p>
            </div>
        `).join('');
        
        if (Orders.orders.length > 5) {
            container.innerHTML += `
                <button class="btn btn-secondary" style="margin-top: 16px;" data-page="orders">
                    View All Orders
                </button>
            `;
            
            container.querySelector('[data-page]')?.addEventListener('click', () => {
                App.navigateTo('orders');
            });
        }
    },
    
    // Setup modals
    setupModals() {
        // Address modal
        const addressModal = document.getElementById('addressModal');
        const paymentModal = document.getElementById('paymentModal');
        
        // Close buttons
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => {
                addressModal?.classList.remove('active');
                paymentModal?.classList.remove('active');
            });
        });
        
        // Close on backdrop click
        [addressModal, paymentModal].forEach(modal => {
            modal?.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });
        
        // Address form
        document.getElementById('modalAddressForm')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.saveAddress();
        });
        
        // Payment form
        document.getElementById('modalPaymentForm')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.savePayment();
        });
        
        // Payment type toggle
        document.getElementById('modalPaymentType')?.addEventListener('change', (e) => {
            document.getElementById('modalCardFields')?.classList.toggle('hidden', e.target.value !== 'card');
            document.getElementById('modalMomoFields')?.classList.toggle('hidden', e.target.value !== 'momo');
        });
    },
    
    // Open address modal
    openAddressModal(address = null) {
        const modal = document.getElementById('addressModal');
        const form = document.getElementById('modalAddressForm');
        
        if (address) {
            document.getElementById('modalAddressLabel').value = address.label || '';
            document.getElementById('modalStreet').value = address.street || '';
            document.getElementById('modalCity').value = address.city || '';
            document.getElementById('modalState').value = address.state || '';
            document.getElementById('modalPostalCode').value = address.postalCode || '';
            document.getElementById('modalCountry').value = address.country || 'Ghana';
            document.getElementById('modalPhone').value = address.phone || '';
            form.dataset.addressId = address._id;
        } else {
            form.reset();
            document.getElementById('modalCountry').value = 'Ghana';
            delete form.dataset.addressId;
        }
        
        modal?.classList.add('active');
    },
    
    // Save address from modal
    async saveAddress() {
        const form = document.getElementById('modalAddressForm');
        const addressId = form.dataset.addressId;
        
        const data = {
            user: Auth.getUserId(),
            label: document.getElementById('modalAddressLabel').value || 'Home',
            street: document.getElementById('modalStreet').value,
            city: document.getElementById('modalCity').value,
            state: document.getElementById('modalState').value,
            postalCode: document.getElementById('modalPostalCode').value,
            country: document.getElementById('modalCountry').value,
            phone: document.getElementById('modalPhone').value
        };
        
        try {
            if (addressId) {
                await API.addresses.update(addressId, data);
                App.showToast('Address updated!', 'success');
            } else {
                await API.addresses.create(data);
                App.showToast('Address added!', 'success');
            }
            
            document.getElementById('addressModal')?.classList.remove('active');
            await this.loadAddresses();
        } catch (error) {
            App.showToast(error.message, 'error');
        }
    },
    
    // Open payment modal
    openPaymentModal() {
        document.getElementById('modalPaymentForm')?.reset();
        document.getElementById('modalCardFields')?.classList.remove('hidden');
        document.getElementById('modalMomoFields')?.classList.add('hidden');
        document.getElementById('paymentModal')?.classList.add('active');
    },
    
    // Save payment method
    async savePayment() {
        const type = document.getElementById('modalPaymentType').value;
        
        const data = {
            user: Auth.getUserId(),
            type
        };
        
        if (type === 'card') {
            data.lastFour = document.getElementById('modalCardNumber').value.slice(-4);
            data.expiry = document.getElementById('modalCardExpiry').value;
            data.cardName = document.getElementById('modalCardName').value;
        } else {
            data.provider = document.getElementById('modalMomoProvider').value;
            data.phone = document.getElementById('modalMomoPhone').value;
        }
        
        try {
            await API.payments.create(data);
            App.showToast('Payment method added!', 'success');
            document.getElementById('paymentModal')?.classList.remove('active');
            await this.loadPayments();
        } catch (error) {
            App.showToast(error.message, 'error');
        }
    }
};
