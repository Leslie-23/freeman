// Cart Module
const Cart = {
    items: [],
    
    // Initialize cart
    async init() {
        if (Auth.isLoggedIn()) {
            await this.loadCart();
        } else {
            // Load from local storage for guests
            const savedCart = localStorage.getItem(CONFIG.STORAGE_KEYS.CART);
            if (savedCart) {
                this.items = JSON.parse(savedCart);
            }
        }
        this.updateCartCount();
    },
    
    // Load cart from server
    async loadCart() {
        if (!Auth.isLoggedIn()) return;
        
        try {
            const response = await API.cart.getByUserId(Auth.getUserId());
            this.items = response.data || response || [];
            this.updateCartCount();
        } catch (error) {
            console.error('Error loading cart:', error);
        }
    },
    
    // Add item to cart
    async addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => 
            (item.product?._id || item.product) === product._id
        );
        
        if (existingItem) {
            existingItem.quantity += quantity;
            if (Auth.isLoggedIn()) {
                try {
                    await API.cart.update(existingItem._id, { 
                        quantity: existingItem.quantity 
                    });
                } catch (error) {
                    console.error('Error updating cart:', error);
                }
            }
        } else {
            const newItem = {
                _id: Date.now().toString(),
                product: product,
                quantity: quantity
            };
            
            if (Auth.isLoggedIn()) {
                try {
                    const response = await API.cart.create({
                        user: Auth.getUserId(),
                        product: product._id,
                        quantity: quantity
                    });
                    newItem._id = response.data?._id || response._id || newItem._id;
                } catch (error) {
                    console.error('Error adding to cart:', error);
                }
            }
            
            this.items.push(newItem);
        }
        
        this.saveToLocalStorage();
        this.updateCartCount();
        App.showToast('Added to cart!', 'success');
    },
    
    // Update item quantity
    async updateQuantity(itemId, quantity) {
        const item = this.items.find(i => i._id === itemId);
        if (!item) return;
        
        if (quantity <= 0) {
            await this.removeItem(itemId);
            return;
        }
        
        item.quantity = quantity;
        
        if (Auth.isLoggedIn()) {
            try {
                await API.cart.update(itemId, { quantity });
            } catch (error) {
                console.error('Error updating cart:', error);
            }
        }
        
        this.saveToLocalStorage();
        this.renderCartPage();
        this.renderCheckoutItems();
    },
    
    // Remove item from cart
    async removeItem(itemId) {
        if (Auth.isLoggedIn()) {
            try {
                await API.cart.delete(itemId);
            } catch (error) {
                console.error('Error removing from cart:', error);
            }
        }
        
        this.items = this.items.filter(i => i._id !== itemId);
        this.saveToLocalStorage();
        this.updateCartCount();
        this.renderCartPage();
        this.renderCheckoutItems();
        App.showToast('Item removed from cart', 'success');
    },
    
    // Clear cart
    async clearCart() {
        if (Auth.isLoggedIn()) {
            try {
                await API.cart.clearByUserId(Auth.getUserId());
            } catch (error) {
                console.error('Error clearing cart:', error);
            }
        }
        
        this.items = [];
        this.saveToLocalStorage();
        this.updateCartCount();
        this.renderCartPage();
    },
    
    // Save to local storage
    saveToLocalStorage() {
        localStorage.setItem(CONFIG.STORAGE_KEYS.CART, JSON.stringify(this.items));
    },
    
    // Update cart count badge
    updateCartCount() {
        const count = this.items.reduce((total, item) => total + item.quantity, 0);
        const badge = document.getElementById('cartCount');
        if (badge) {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        }
    },
    
    // Get cart totals
    getTotals() {
        const subtotal = this.items.reduce((total, item) => {
            const price = item.product?.price || 0;
            return total + (price * item.quantity);
        }, 0);
        
        const shipping = subtotal > 500 ? 0 : 25; // Free shipping over 500
        const tax = subtotal * 0.125; // 12.5% tax
        const total = subtotal + shipping + tax;
        
        return { subtotal, shipping, tax, total };
    },
    
    // Render cart page
    renderCartPage() {
        const container = document.getElementById('cartItems');
        if (!container) return;
        
        if (this.items.length === 0) {
            container.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <h3>Your cart is empty</h3>
                    <p>Add some products to get started</p>
                    <button class="btn btn-primary" data-page="products">Browse Products</button>
                </div>
            `;
            
            container.querySelector('[data-page]')?.addEventListener('click', () => {
                App.navigateTo('products');
            });
            
            // Hide summary
            document.querySelector('.cart-summary')?.classList.add('hidden');
            return;
        }
        
        document.querySelector('.cart-summary')?.classList.remove('hidden');
        
        container.innerHTML = this.items.map(item => {
            const product = item.product;
            return `
                <div class="cart-item" data-item-id="${item._id}">
                    <div class="cart-item-image">
                        ${product?.images?.length > 0 
                            ? `<img src="${product.images[0]}" alt="${product.name}">`
                            : '<i class="fas fa-image placeholder-icon"></i>'
                        }
                    </div>
                    <div class="cart-item-info">
                        <h4 class="cart-item-name">${product?.name || 'Product'}</h4>
                        <p class="cart-item-price">${CONFIG.CURRENCY_SYMBOL}${(product?.price || 0).toLocaleString()}</p>
                        <div class="cart-item-actions">
                            <div class="quantity-input">
                                <button type="button" class="decrease-qty">-</button>
                                <input type="number" value="${item.quantity}" min="1" class="item-qty">
                                <button type="button" class="increase-qty">+</button>
                            </div>
                            <button class="remove-btn" title="Remove">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        // Setup event listeners
        container.querySelectorAll('.cart-item').forEach(item => {
            const itemId = item.dataset.itemId;
            const qtyInput = item.querySelector('.item-qty');
            
            item.querySelector('.decrease-qty')?.addEventListener('click', () => {
                const newQty = parseInt(qtyInput.value) - 1;
                this.updateQuantity(itemId, newQty);
            });
            
            item.querySelector('.increase-qty')?.addEventListener('click', () => {
                const newQty = parseInt(qtyInput.value) + 1;
                this.updateQuantity(itemId, newQty);
            });
            
            qtyInput?.addEventListener('change', () => {
                this.updateQuantity(itemId, parseInt(qtyInput.value));
            });
            
            item.querySelector('.remove-btn')?.addEventListener('click', () => {
                this.removeItem(itemId);
            });
        });
        
        // Update totals
        this.updateCartTotals();
    },
    
    // Update cart totals display
    updateCartTotals() {
        const { subtotal, shipping, tax, total } = this.getTotals();
        
        const subtotalEl = document.getElementById('cartSubtotal');
        const shippingEl = document.getElementById('cartShipping');
        const taxEl = document.getElementById('cartTax');
        const totalEl = document.getElementById('cartTotal');
        
        if (subtotalEl) subtotalEl.textContent = `${CONFIG.CURRENCY_SYMBOL}${subtotal.toFixed(2)}`;
        if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `${CONFIG.CURRENCY_SYMBOL}${shipping.toFixed(2)}`;
        if (taxEl) taxEl.textContent = `${CONFIG.CURRENCY_SYMBOL}${tax.toFixed(2)}`;
        if (totalEl) totalEl.textContent = `${CONFIG.CURRENCY_SYMBOL}${total.toFixed(2)}`;
    },
    
    // Render checkout items
    renderCheckoutItems() {
        const container = document.getElementById('checkoutItems');
        if (!container) return;
        
        container.innerHTML = this.items.map(item => {
            const product = item.product;
            return `
                <div class="checkout-item">
                    <div class="checkout-item-image">
                        ${product?.images?.length > 0 
                            ? `<img src="${product.images[0]}" alt="${product.name}">`
                            : '<i class="fas fa-image" style="color: var(--gray-300);"></i>'
                        }
                    </div>
                    <div class="checkout-item-info">
                        <p class="checkout-item-name">${product?.name || 'Product'}</p>
                        <p class="checkout-item-qty">Qty: ${item.quantity}</p>
                    </div>
                    <span class="checkout-item-price">
                        ${CONFIG.CURRENCY_SYMBOL}${((product?.price || 0) * item.quantity).toLocaleString()}
                    </span>
                </div>
            `;
        }).join('');
        
        // Update checkout totals
        const { subtotal, shipping, tax, total } = this.getTotals();
        
        const checkoutSubtotal = document.getElementById('checkoutSubtotal');
        const checkoutShipping = document.getElementById('checkoutShipping');
        const checkoutTax = document.getElementById('checkoutTax');
        const checkoutTotal = document.getElementById('checkoutTotal');
        
        if (checkoutSubtotal) checkoutSubtotal.textContent = `${CONFIG.CURRENCY_SYMBOL}${subtotal.toFixed(2)}`;
        if (checkoutShipping) checkoutShipping.textContent = shipping === 0 ? 'FREE' : `${CONFIG.CURRENCY_SYMBOL}${shipping.toFixed(2)}`;
        if (checkoutTax) checkoutTax.textContent = `${CONFIG.CURRENCY_SYMBOL}${tax.toFixed(2)}`;
        if (checkoutTotal) checkoutTotal.textContent = `${CONFIG.CURRENCY_SYMBOL}${total.toFixed(2)}`;
    },
    
    // Setup cart page
    setup() {
        // Checkout button
        document.getElementById('checkoutBtn')?.addEventListener('click', () => {
            if (!Auth.requireAuth()) return;
            
            if (this.items.length === 0) {
                App.showToast('Your cart is empty', 'warning');
                return;
            }
            
            App.navigateTo('checkout');
        });
    }
};
