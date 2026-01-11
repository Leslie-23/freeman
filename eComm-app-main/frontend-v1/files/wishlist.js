// Wishlist Module
const Wishlist = {
    items: [],
    
    // Initialize wishlist
    async init() {
        if (Auth.isLoggedIn()) {
            await this.loadWishlist();
        } else {
            const saved = localStorage.getItem(CONFIG.STORAGE_KEYS.WISHLIST);
            if (saved) {
                this.items = JSON.parse(saved);
            }
        }
        this.updateWishlistCount();
    },
    
    // Load wishlist from server
    async loadWishlist() {
        if (!Auth.isLoggedIn()) return;
        
        try {
            const response = await API.wishlist.getByUserId(Auth.getUserId());
            this.items = response.data || response || [];
            this.updateWishlistCount();
        } catch (error) {
            console.error('Error loading wishlist:', error);
        }
    },
    
    // Check if product is in wishlist
    isInWishlist(productId) {
        return this.items.some(item => 
            (item.product?._id || item.product) === productId
        );
    },
    
    // Toggle wishlist
    async toggleWishlist(productId) {
        if (this.isInWishlist(productId)) {
            await this.removeFromWishlist(productId);
        } else {
            await this.addToWishlist(productId);
        }
    },
    
    // Add to wishlist
    async addToWishlist(productId) {
        const product = Products.allProducts.find(p => p._id === productId);
        if (!product) return;
        
        const newItem = {
            _id: Date.now().toString(),
            product: product
        };
        
        if (Auth.isLoggedIn()) {
            try {
                const response = await API.wishlist.create({
                    user: Auth.getUserId(),
                    product: productId
                });
                newItem._id = response.data?._id || response._id || newItem._id;
            } catch (error) {
                console.error('Error adding to wishlist:', error);
            }
        }
        
        this.items.push(newItem);
        this.saveToLocalStorage();
        this.updateWishlistCount();
        this.updateWishlistButtons(productId, true);
        App.showToast('Added to wishlist!', 'success');
    },
    
    // Remove from wishlist
    async removeFromWishlist(productId) {
        const item = this.items.find(i => 
            (i.product?._id || i.product) === productId
        );
        
        if (!item) return;
        
        if (Auth.isLoggedIn()) {
            try {
                await API.wishlist.delete(item._id);
            } catch (error) {
                console.error('Error removing from wishlist:', error);
            }
        }
        
        this.items = this.items.filter(i => 
            (i.product?._id || i.product) !== productId
        );
        
        this.saveToLocalStorage();
        this.updateWishlistCount();
        this.updateWishlistButtons(productId, false);
        this.renderWishlistPage();
        App.showToast('Removed from wishlist', 'success');
    },
    
    // Save to local storage
    saveToLocalStorage() {
        localStorage.setItem(CONFIG.STORAGE_KEYS.WISHLIST, JSON.stringify(this.items));
    },
    
    // Update wishlist count badge
    updateWishlistCount() {
        const badge = document.getElementById('wishlistCount');
        if (badge) {
            badge.textContent = this.items.length;
            badge.style.display = this.items.length > 0 ? 'flex' : 'none';
        }
    },
    
    // Update wishlist buttons on product cards
    updateWishlistButtons(productId, inWishlist) {
        document.querySelectorAll(`.wishlist-btn[data-product-id="${productId}"]`).forEach(btn => {
            btn.classList.toggle('in-wishlist', inWishlist);
            const icon = btn.querySelector('i');
            icon.classList.toggle('fas', inWishlist);
            icon.classList.toggle('far', !inWishlist);
        });
    },
    
    // Render wishlist page
    renderWishlistPage() {
        const grid = document.getElementById('wishlistGrid');
        const emptyState = document.getElementById('emptyWishlist');
        
        if (!grid) return;
        
        if (this.items.length === 0) {
            grid.innerHTML = '';
            emptyState?.classList.remove('hidden');
            
            emptyState?.querySelector('[data-page]')?.addEventListener('click', () => {
                App.navigateTo('products');
            });
            return;
        }
        
        emptyState?.classList.add('hidden');
        
        grid.innerHTML = this.items.map(item => {
            const product = item.product;
            if (!product) return '';
            
            return `
                <div class="product-card" data-product-id="${product._id}">
                    <div class="product-image">
                        ${product.images?.length > 0 
                            ? `<img src="${product.images[0]}" alt="${product.name}">`
                            : '<i class="fas fa-image placeholder-icon"></i>'
                        }
                        <div class="product-actions" style="opacity: 1;">
                            <button class="wishlist-btn in-wishlist" data-product-id="${product._id}" title="Remove from wishlist">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                    <div class="product-info">
                        <span class="product-category">${product.category?.name || 'General'}</span>
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-rating">
                            <div class="stars">${Products.renderStars(product.rating || 0)}</div>
                            <span class="rating-count">(${product.numReviews || 0})</span>
                        </div>
                        <div class="product-price">
                            <span class="current-price">${CONFIG.CURRENCY_SYMBOL}${product.price.toLocaleString()}</span>
                        </div>
                        <button class="btn btn-primary add-to-cart-btn" data-product-id="${product._id}">
                            <i class="fas fa-shopping-cart"></i>
                            Add to Cart
                        </button>
                    </div>
                </div>
            `;
        }).join('');
        
        // Setup event listeners
        grid.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                this.removeFromWishlist(productId);
            });
        });
        
        grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                const product = Products.allProducts.find(p => p._id === productId);
                if (product) {
                    await Cart.addItem(product);
                }
            });
        });
        
        grid.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('button')) {
                    const productId = card.dataset.productId;
                    Products.viewProduct(productId);
                }
            });
        });
    }
};
