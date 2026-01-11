// Orders Module
const Orders = {
    orders: [],
    selectedAddress: null,
    selectedPayment: 'card',
    
    // Initialize orders
    async init() {
        if (Auth.isLoggedIn()) {
            await this.loadOrders();
        }
        this.setupCheckout();
    },
    
    // Load user orders
    async loadOrders() {
        if (!Auth.isLoggedIn()) return;
        
        try {
            const response = await API.orders.getByUserId(Auth.getUserId());
            this.orders = response.data || response || [];
        } catch (error) {
            console.error('Error loading orders:', error);
            // Mock orders for demo
            this.orders = [];
        }
    },
    
    // Render orders page
    renderOrdersPage() {
        const container = document.getElementById('ordersList');
        const emptyState = document.getElementById('emptyOrders');
        
        if (!container) return;
        
        if (this.orders.length === 0) {
            container.innerHTML = '';
            emptyState?.classList.remove('hidden');
            
            emptyState?.querySelector('[data-page]')?.addEventListener('click', () => {
                App.navigateTo('products');
            });
            return;
        }
        
        emptyState?.classList.add('hidden');
        
        container.innerHTML = this.orders.map(order => `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <span class="order-id">Order #${order._id?.slice(-8) || order.id}</span>
                        <span class="order-date">${new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                    <span class="order-status ${order.status?.toLowerCase()}">${order.status || 'Pending'}</span>
                </div>
                <div class="order-items">
                    ${(order.items || []).map(item => `
                        <div class="order-item">
                            <div class="order-item-image">
                                ${item.product?.images?.length > 0 
                                    ? `<img src="${item.product.images[0]}" alt="${item.product.name}">`
                                    : ''
                                }
                            </div>
                            <div class="order-item-info">
                                <h4>${item.product?.name || 'Product'}</h4>
                                <p>Qty: ${item.quantity} × ${CONFIG.CURRENCY_SYMBOL}${(item.price || item.product?.price || 0).toLocaleString()}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="order-footer">
                    <span class="order-total">Total: ${CONFIG.CURRENCY_SYMBOL}${(order.total || 0).toLocaleString()}</span>
                    ${order.status === 'delivered' ? `
                        <button class="btn btn-secondary btn-sm" data-order-id="${order._id}">
                            <i class="fas fa-redo"></i> Reorder
                        </button>
                    ` : ''}
                </div>
            </div>
        `).join('');
        
        // Setup reorder buttons
        container.querySelectorAll('[data-order-id]').forEach(btn => {
            btn.addEventListener('click', async () => {
                const orderId = btn.dataset.orderId;
                await this.reorder(orderId);
            });
        });
    },
    
    // Reorder
    async reorder(orderId) {
        const order = this.orders.find(o => o._id === orderId);
        if (!order) return;
        
        for (const item of order.items) {
            const product = Products.allProducts.find(p => 
                p._id === (item.product?._id || item.product)
            );
            if (product) {
                await Cart.addItem(product, item.quantity);
            }
        }
        
        App.showToast('Items added to cart!', 'success');
        App.navigateTo('cart');
    },
    
    // Setup checkout page
    setupCheckout() {
        // Payment method selection
        document.querySelectorAll('input[name="payment"]').forEach(input => {
            input.addEventListener('change', () => {
                this.selectedPayment = input.value;
                document.getElementById('cardPayment')?.classList.toggle('hidden', input.value !== 'card');
                document.getElementById('momoPayment')?.classList.toggle('hidden', input.value !== 'momo');
            });
        });
        
        // Add new address button
        document.getElementById('addNewAddress')?.addEventListener('click', () => {
            document.getElementById('addressForm')?.classList.remove('hidden');
        });
        
        // Address form submission
        document.getElementById('addressForm')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.saveAddress();
        });
        
        // Place order button
        document.getElementById('placeOrderBtn')?.addEventListener('click', async () => {
            await this.placeOrder();
        });
    },
    
    // Load checkout page data
    async loadCheckoutData() {
        if (!Auth.isLoggedIn()) return;
        
        // Load saved addresses
        await this.loadAddresses();
        
        // Render cart items
        Cart.renderCheckoutItems();
    },
    
    // Load user addresses
    async loadAddresses() {
        try {
            const response = await API.addresses.getByUserId(Auth.getUserId());
            const addresses = response.data || response || [];
            this.renderAddresses(addresses);
        } catch (error) {
            console.error('Error loading addresses:', error);
            this.renderAddresses([]);
        }
    },
    
    // Render addresses
    renderAddresses(addresses) {
        const container = document.getElementById('savedAddresses');
        if (!container) return;
        
        if (addresses.length === 0) {
            container.innerHTML = '<p>No saved addresses. Add a new one below.</p>';
            document.getElementById('addressForm')?.classList.remove('hidden');
            return;
        }
        
        container.innerHTML = addresses.map((addr, i) => `
            <div class="address-card ${i === 0 ? 'selected' : ''}" data-address-id="${addr._id}">
                <p class="address-label">${addr.label || 'Address'}</p>
                <p class="address-text">
                    ${addr.street}<br>
                    ${addr.city}, ${addr.state} ${addr.postalCode}<br>
                    ${addr.country}<br>
                    Phone: ${addr.phone}
                </p>
            </div>
        `).join('');
        
        // Select first address by default
        if (addresses.length > 0) {
            this.selectedAddress = addresses[0];
        }
        
        // Setup selection
        container.querySelectorAll('.address-card').forEach(card => {
            card.addEventListener('click', () => {
                container.querySelectorAll('.address-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.selectedAddress = addresses.find(a => a._id === card.dataset.addressId);
            });
        });
    },
    
    // Save new address
    async saveAddress() {
        const addressData = {
            user: Auth.getUserId(),
            label: document.getElementById('street')?.value ? 'New Address' : 'Home',
            street: document.getElementById('street')?.value,
            city: document.getElementById('city')?.value,
            state: document.getElementById('state')?.value,
            postalCode: document.getElementById('postalCode')?.value,
            country: document.getElementById('country')?.value,
            phone: document.getElementById('phone')?.value
        };
        
        try {
            await API.addresses.create(addressData);
            App.showToast('Address saved!', 'success');
            document.getElementById('addressForm')?.classList.add('hidden');
            document.getElementById('addressForm')?.reset();
            await this.loadAddresses();
        } catch (error) {
            App.showToast(error.message, 'error');
        }
    },
    
    // Place order
    async placeOrder() {
        if (!Auth.requireAuth()) return;
        
        if (Cart.items.length === 0) {
            App.showToast('Your cart is empty', 'warning');
            return;
        }
        
        if (!this.selectedAddress) {
            App.showToast('Please select a delivery address', 'warning');
            return;
        }
        
        const { subtotal, shipping, tax, total } = Cart.getTotals();
        
        const orderData = {
            user: Auth.getUserId(),
            items: Cart.items.map(item => ({
                product: item.product?._id || item.product,
                quantity: item.quantity,
                price: item.product?.price || 0
            })),
            shippingAddress: this.selectedAddress._id,
            paymentMethod: this.selectedPayment,
            subtotal,
            shipping,
            tax,
            total,
            status: 'pending'
        };
        
        try {
            App.showLoading();
            
            const response = await API.orders.create(orderData);
            
            // Clear cart
            await Cart.clearCart();
            
            // Reload orders
            await this.loadOrders();
            
            App.hideLoading();
            App.showToast('Order placed successfully!', 'success');
            App.navigateTo('orders');
            
        } catch (error) {
            App.hideLoading();
            App.showToast(error.message || 'Failed to place order', 'error');
        }
    }
};
