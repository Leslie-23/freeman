// Products Module
const Products = {
    allProducts: [],
    filteredProducts: [],
    categories: [],
    brands: [],
    currentPage: 1,
    selectedProduct: null,
    
    // Initialize products
    async init() {
        await this.loadCategories();
        await this.loadBrands();
        await this.loadProducts();
        this.setupFilters();
        this.setupSearch();
    },
    
    // Load all categories
    async loadCategories() {
        try {
            const response = await API.categories.getAll();
            this.categories = response.data || response || [];
            this.renderCategories();
            this.renderCategoryFilters();
        } catch (error) {
            console.error('Error loading categories:', error);
            // Use mock data for demo
            this.categories = [
                { _id: '1', name: 'Electronics', icon: 'fas fa-laptop' },
                { _id: '2', name: 'Fashion', icon: 'fas fa-tshirt' },
                { _id: '3', name: 'Home & Garden', icon: 'fas fa-home' },
                { _id: '4', name: 'Sports', icon: 'fas fa-football-ball' },
                { _id: '5', name: 'Beauty', icon: 'fas fa-spa' },
                { _id: '6', name: 'Books', icon: 'fas fa-book' }
            ];
            this.renderCategories();
            this.renderCategoryFilters();
        }
    },
    
    // Load all brands
    async loadBrands() {
        try {
            const response = await API.brands.getAll();
            this.brands = response.data || response || [];
            this.renderBrands();
            this.renderBrandFilters();
        } catch (error) {
            console.error('Error loading brands:', error);
            // Use mock data for demo
            this.brands = [
                { _id: '1', name: 'Apple' },
                { _id: '2', name: 'Samsung' },
                { _id: '3', name: 'Nike' },
                { _id: '4', name: 'Adidas' },
                { _id: '5', name: 'Sony' }
            ];
            this.renderBrands();
            this.renderBrandFilters();
        }
    },
    
    // Load all products
    async loadProducts() {
        try {
            App.showLoading();
            const response = await API.products.getAll();
            this.allProducts = response.data || response || [];
            this.filteredProducts = [...this.allProducts];
            App.hideLoading();
        } catch (error) {
            console.error('Error loading products:', error);
            App.hideLoading();
            // Use mock data for demo
            this.allProducts = this.getMockProducts();
            this.filteredProducts = [...this.allProducts];
        }
        
        this.renderProducts();
        this.renderFeaturedProducts();
    },
    
    // Get mock products for demo
    getMockProducts() {
        return [
            {
                _id: '1',
                name: 'iPhone 15 Pro Max',
                description: 'Latest Apple smartphone with A17 Pro chip',
                price: 8999,
                originalPrice: 9999,
                category: { _id: '1', name: 'Electronics' },
                brand: { _id: '1', name: 'Apple' },
                images: [],
                rating: 4.8,
                numReviews: 256,
                stock: 50,
                isNew: true
            },
            {
                _id: '2',
                name: 'Samsung Galaxy S24 Ultra',
                description: 'Premium Android smartphone with AI features',
                price: 7499,
                originalPrice: 7999,
                category: { _id: '1', name: 'Electronics' },
                brand: { _id: '2', name: 'Samsung' },
                images: [],
                rating: 4.7,
                numReviews: 189,
                stock: 35
            },
            {
                _id: '3',
                name: 'Nike Air Max 270',
                description: 'Comfortable running shoes with Air unit',
                price: 899,
                category: { _id: '4', name: 'Sports' },
                brand: { _id: '3', name: 'Nike' },
                images: [],
                rating: 4.5,
                numReviews: 432,
                stock: 100
            },
            {
                _id: '4',
                name: 'Sony WH-1000XM5',
                description: 'Premium noise-canceling headphones',
                price: 2299,
                originalPrice: 2499,
                category: { _id: '1', name: 'Electronics' },
                brand: { _id: '5', name: 'Sony' },
                images: [],
                rating: 4.9,
                numReviews: 567,
                stock: 25,
                isNew: true
            },
            {
                _id: '5',
                name: 'Adidas Ultraboost 23',
                description: 'Energy-returning running shoes',
                price: 1199,
                category: { _id: '4', name: 'Sports' },
                brand: { _id: '4', name: 'Adidas' },
                images: [],
                rating: 4.6,
                numReviews: 321,
                stock: 80
            },
            {
                _id: '6',
                name: 'MacBook Pro 14"',
                description: 'Powerful laptop with M3 Pro chip',
                price: 14999,
                category: { _id: '1', name: 'Electronics' },
                brand: { _id: '1', name: 'Apple' },
                images: [],
                rating: 4.9,
                numReviews: 145,
                stock: 20
            }
        ];
    },
    
    // Render categories on home page
    renderCategories() {
        const homeGrid = document.getElementById('homeCategoriesGrid');
        const allGrid = document.getElementById('allCategoriesGrid');
        
        const categoryIcons = {
            'Electronics': 'fas fa-laptop',
            'Fashion': 'fas fa-tshirt',
            'Home & Garden': 'fas fa-home',
            'Sports': 'fas fa-football-ball',
            'Beauty': 'fas fa-spa',
            'Books': 'fas fa-book',
            'default': 'fas fa-tag'
        };
        
        const html = this.categories.map(cat => `
            <div class="category-card" data-category="${cat._id}">
                <i class="${cat.icon || categoryIcons[cat.name] || categoryIcons.default}"></i>
                <h3>${cat.name}</h3>
            </div>
        `).join('');
        
        if (homeGrid) homeGrid.innerHTML = html;
        if (allGrid) allGrid.innerHTML = html;
        
        // Add click listeners
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                const categoryId = card.dataset.category;
                this.filterByCategory(categoryId);
                App.navigateTo('products');
            });
        });
    },
    
    // Render category filters
    renderCategoryFilters() {
        const container = document.getElementById('categoryFilters');
        if (!container) return;
        
        container.innerHTML = this.categories.map(cat => `
            <label>
                <input type="checkbox" name="category" value="${cat._id}">
                ${cat.name}
            </label>
        `).join('');
    },
    
    // Render brands on home page
    renderBrands() {
        const grid = document.getElementById('brandsGrid');
        if (!grid) return;
        
        grid.innerHTML = this.brands.map(brand => `
            <div class="brand-card" data-brand="${brand._id}">
                <span>${brand.name}</span>
            </div>
        `).join('');
        
        // Add click listeners
        document.querySelectorAll('.brand-card').forEach(card => {
            card.addEventListener('click', () => {
                const brandId = card.dataset.brand;
                this.filterByBrand(brandId);
                App.navigateTo('products');
            });
        });
    },
    
    // Render brand filters
    renderBrandFilters() {
        const container = document.getElementById('brandFilters');
        if (!container) return;
        
        container.innerHTML = this.brands.map(brand => `
            <label>
                <input type="checkbox" name="brand" value="${brand._id}">
                ${brand.name}
            </label>
        `).join('');
    },
    
    // Render products grid
    renderProducts(products = this.filteredProducts) {
        const grid = document.getElementById('productsGrid');
        if (!grid) return;
        
        if (products.length === 0) {
            grid.innerHTML = `
                <div class="empty-state" style="grid-column: 1/-1;">
                    <i class="fas fa-search"></i>
                    <h3>No products found</h3>
                    <p>Try adjusting your filters</p>
                </div>
            `;
            return;
        }
        
        // Pagination
        const startIndex = (this.currentPage - 1) * CONFIG.ITEMS_PER_PAGE;
        const endIndex = startIndex + CONFIG.ITEMS_PER_PAGE;
        const paginatedProducts = products.slice(startIndex, endIndex);
        
        grid.innerHTML = paginatedProducts.map(product => this.createProductCard(product)).join('');
        
        this.setupProductCardEvents();
        this.renderPagination(products.length);
    },
    
    // Render featured products
    renderFeaturedProducts() {
        const grid = document.getElementById('featuredProductsGrid');
        if (!grid) return;
        
        const featured = this.allProducts.slice(0, 4);
        grid.innerHTML = featured.map(product => this.createProductCard(product)).join('');
        
        this.setupProductCardEvents();
    },
    
    // Create product card HTML
    createProductCard(product) {
        const isInWishlist = Wishlist.isInWishlist(product._id);
        const categoryName = product.category?.name || 'General';
        const hasDiscount = product.originalPrice && product.originalPrice > product.price;
        const discount = hasDiscount 
            ? Math.round((1 - product.price / product.originalPrice) * 100) 
            : 0;
        
        return `
            <div class="product-card" data-product-id="${product._id}">
                <div class="product-image">
                    ${product.images?.length > 0 
                        ? `<img src="${product.images[0]}" alt="${product.name}">`
                        : '<i class="fas fa-image placeholder-icon"></i>'
                    }
                    <div class="product-badges">
                        ${hasDiscount ? `<span class="badge-sale">-${discount}%</span>` : ''}
                        ${product.isNew ? '<span class="badge-new">NEW</span>' : ''}
                    </div>
                    <div class="product-actions">
                        <button class="wishlist-btn ${isInWishlist ? 'in-wishlist' : ''}" 
                                data-product-id="${product._id}" 
                                title="${isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}">
                            <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                        </button>
                        <button class="quick-view-btn" data-product-id="${product._id}" title="Quick view">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-category">${categoryName}</span>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        <div class="stars">
                            ${this.renderStars(product.rating || 0)}
                        </div>
                        <span class="rating-count">(${product.numReviews || 0})</span>
                    </div>
                    <div class="product-price">
                        <span class="current-price">${CONFIG.CURRENCY_SYMBOL}${product.price.toLocaleString()}</span>
                        ${hasDiscount 
                            ? `<span class="original-price">${CONFIG.CURRENCY_SYMBOL}${product.originalPrice.toLocaleString()}</span>` 
                            : ''
                        }
                    </div>
                    <button class="btn btn-primary add-to-cart-btn" data-product-id="${product._id}">
                        <i class="fas fa-shopping-cart"></i>
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    },
    
    // Render star rating
    renderStars(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars += '<i class="fas fa-star"></i>';
            } else if (i - 0.5 <= rating) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        return stars;
    },
    
    // Setup product card events
    setupProductCardEvents() {
        // Add to cart buttons
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                const product = this.allProducts.find(p => p._id === productId);
                if (product) {
                    await Cart.addItem(product);
                }
            });
        });
        
        // Wishlist buttons
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                await Wishlist.toggleWishlist(productId);
            });
        });
        
        // Quick view / Product click
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('button')) {
                    const productId = card.dataset.productId;
                    this.viewProduct(productId);
                }
            });
        });
        
        document.querySelectorAll('.quick-view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                this.viewProduct(productId);
            });
        });
    },
    
    // Render pagination
    renderPagination(totalItems) {
        const container = document.getElementById('productsPagination');
        if (!container) return;
        
        const totalPages = Math.ceil(totalItems / CONFIG.ITEMS_PER_PAGE);
        
        if (totalPages <= 1) {
            container.innerHTML = '';
            return;
        }
        
        let html = `
            <button ${this.currentPage === 1 ? 'disabled' : ''} data-page="${this.currentPage - 1}">
                <i class="fas fa-chevron-left"></i>
            </button>
        `;
        
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= this.currentPage - 1 && i <= this.currentPage + 1)) {
                html += `
                    <button class="${i === this.currentPage ? 'active' : ''}" data-page="${i}">
                        ${i}
                    </button>
                `;
            } else if (i === this.currentPage - 2 || i === this.currentPage + 2) {
                html += '<span>...</span>';
            }
        }
        
        html += `
            <button ${this.currentPage === totalPages ? 'disabled' : ''} data-page="${this.currentPage + 1}">
                <i class="fas fa-chevron-right"></i>
            </button>
        `;
        
        container.innerHTML = html;
        
        // Add click listeners
        container.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', () => {
                const page = parseInt(btn.dataset.page);
                if (page && page !== this.currentPage) {
                    this.currentPage = page;
                    this.renderProducts();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        });
    },
    
    // View single product
    async viewProduct(productId) {
        try {
            App.showLoading();
            
            // Try to get from API first
            try {
                const response = await API.products.getById(productId);
                this.selectedProduct = response.data || response;
            } catch (error) {
                // Fallback to local data
                this.selectedProduct = this.allProducts.find(p => p._id === productId);
            }
            
            App.hideLoading();
            
            if (!this.selectedProduct) {
                App.showToast('Product not found', 'error');
                return;
            }
            
            this.renderProductDetail();
            await this.loadProductReviews(productId);
            App.navigateTo('product-detail');
            
        } catch (error) {
            App.hideLoading();
            App.showToast('Error loading product', 'error');
        }
    },
    
    // Render product detail page
    renderProductDetail() {
        const container = document.getElementById('productDetail');
        if (!container || !this.selectedProduct) return;
        
        const product = this.selectedProduct;
        const hasDiscount = product.originalPrice && product.originalPrice > product.price;
        const isInWishlist = Wishlist.isInWishlist(product._id);
        
        container.innerHTML = `
            <div class="product-gallery">
                <div class="main-image">
                    ${product.images?.length > 0 
                        ? `<img src="${product.images[0]}" alt="${product.name}" id="mainProductImage">`
                        : '<i class="fas fa-image placeholder-icon"></i>'
                    }
                </div>
                ${product.images?.length > 1 ? `
                    <div class="thumbnail-images">
                        ${product.images.map((img, i) => `
                            <div class="thumbnail ${i === 0 ? 'active' : ''}" data-image="${img}">
                                <img src="${img}" alt="Thumbnail ${i + 1}">
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
            
            <div class="product-details-info">
                <h1>${product.name}</h1>
                
                <div class="product-rating">
                    <div class="stars">${this.renderStars(product.rating || 0)}</div>
                    <span class="rating-count">(${product.numReviews || 0} reviews)</span>
                </div>
                
                <div class="product-price">
                    <span class="current-price">${CONFIG.CURRENCY_SYMBOL}${product.price.toLocaleString()}</span>
                    ${hasDiscount 
                        ? `<span class="original-price">${CONFIG.CURRENCY_SYMBOL}${product.originalPrice.toLocaleString()}</span>` 
                        : ''
                    }
                </div>
                
                <p class="product-description">${product.description || 'No description available'}</p>
                
                <div class="product-meta">
                    <p><strong>Category:</strong> ${product.category?.name || 'N/A'}</p>
                    <p><strong>Brand:</strong> ${product.brand?.name || 'N/A'}</p>
                    <p><strong>Availability:</strong> ${product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
                </div>
                
                <div class="quantity-selector">
                    <label>Quantity:</label>
                    <div class="quantity-input">
                        <button type="button" id="decreaseQty">-</button>
                        <input type="number" id="productQty" value="1" min="1" max="${product.stock}">
                        <button type="button" id="increaseQty">+</button>
                    </div>
                </div>
                
                <div class="product-actions-main">
                    <button class="btn btn-primary" id="addToCartDetail" ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i>
                        Add to Cart
                    </button>
                    <button class="btn btn-outline" id="addToWishlistDetail">
                        <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                        ${isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
                    </button>
                </div>
            </div>
        `;
        
        // Setup thumbnail click
        document.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.addEventListener('click', () => {
                const mainImg = document.getElementById('mainProductImage');
                if (mainImg) {
                    mainImg.src = thumb.dataset.image;
                }
                document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            });
        });
        
        // Setup quantity controls
        const qtyInput = document.getElementById('productQty');
        document.getElementById('decreaseQty')?.addEventListener('click', () => {
            if (qtyInput.value > 1) qtyInput.value = parseInt(qtyInput.value) - 1;
        });
        document.getElementById('increaseQty')?.addEventListener('click', () => {
            if (qtyInput.value < product.stock) qtyInput.value = parseInt(qtyInput.value) + 1;
        });
        
        // Add to cart
        document.getElementById('addToCartDetail')?.addEventListener('click', async () => {
            const qty = parseInt(qtyInput.value);
            await Cart.addItem(product, qty);
        });
        
        // Add to wishlist
        document.getElementById('addToWishlistDetail')?.addEventListener('click', async () => {
            await Wishlist.toggleWishlist(product._id);
            this.renderProductDetail(); // Refresh to update button
        });
        
        // Show review form if logged in
        const reviewForm = document.getElementById('reviewForm');
        if (reviewForm) {
            reviewForm.classList.toggle('hidden', !Auth.isLoggedIn());
        }
    },
    
    // Load product reviews
    async loadProductReviews(productId) {
        const container = document.getElementById('reviewsList');
        if (!container) return;
        
        try {
            const response = await API.reviews.getByProductId(productId);
            const reviews = response.data || response || [];
            
            if (reviews.length === 0) {
                container.innerHTML = '<p class="text-center">No reviews yet. Be the first to review!</p>';
                return;
            }
            
            container.innerHTML = reviews.map(review => `
                <div class="review-card">
                    <div class="review-header">
                        <span class="review-author">${review.user?.name || 'Anonymous'}</span>
                        <span class="review-date">${new Date(review.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div class="review-rating">
                        ${this.renderStars(review.rating)}
                    </div>
                    <p class="review-text">${review.comment}</p>
                </div>
            `).join('');
        } catch (error) {
            console.error('Error loading reviews:', error);
            container.innerHTML = '<p class="text-center">No reviews yet.</p>';
        }
    },
    
    // Setup filters
    setupFilters() {
        // Apply filters button
        document.getElementById('applyFilters')?.addEventListener('click', () => {
            this.applyFilters();
        });
        
        // Clear filters button
        document.getElementById('clearFilters')?.addEventListener('click', () => {
            this.clearFilters();
        });
        
        // Sort select
        document.getElementById('sortSelect')?.addEventListener('change', (e) => {
            this.sortProducts(e.target.value);
        });
    },
    
    // Apply filters
    applyFilters() {
        const selectedCategories = Array.from(
            document.querySelectorAll('input[name="category"]:checked')
        ).map(i => i.value);
        
        const selectedBrands = Array.from(
            document.querySelectorAll('input[name="brand"]:checked')
        ).map(i => i.value);
        
        const minPrice = parseFloat(document.getElementById('minPrice')?.value) || 0;
        const maxPrice = parseFloat(document.getElementById('maxPrice')?.value) || Infinity;
        
        this.filteredProducts = this.allProducts.filter(product => {
            const categoryMatch = selectedCategories.length === 0 || 
                selectedCategories.includes(product.category?._id);
            const brandMatch = selectedBrands.length === 0 || 
                selectedBrands.includes(product.brand?._id);
            const priceMatch = product.price >= minPrice && product.price <= maxPrice;
            
            return categoryMatch && brandMatch && priceMatch;
        });
        
        this.currentPage = 1;
        this.renderProducts();
    },
    
    // Clear filters
    clearFilters() {
        document.querySelectorAll('input[name="category"]:checked').forEach(i => i.checked = false);
        document.querySelectorAll('input[name="brand"]:checked').forEach(i => i.checked = false);
        document.getElementById('minPrice').value = '';
        document.getElementById('maxPrice').value = '';
        
        this.filteredProducts = [...this.allProducts];
        this.currentPage = 1;
        this.renderProducts();
    },
    
    // Filter by category
    filterByCategory(categoryId) {
        this.filteredProducts = this.allProducts.filter(p => p.category?._id === categoryId);
        this.currentPage = 1;
        
        // Check the category checkbox
        document.querySelectorAll('input[name="category"]').forEach(i => {
            i.checked = i.value === categoryId;
        });
    },
    
    // Filter by brand
    filterByBrand(brandId) {
        this.filteredProducts = this.allProducts.filter(p => p.brand?._id === brandId);
        this.currentPage = 1;
        
        // Check the brand checkbox
        document.querySelectorAll('input[name="brand"]').forEach(i => {
            i.checked = i.value === brandId;
        });
    },
    
    // Sort products
    sortProducts(sortBy) {
        switch (sortBy) {
            case 'price-low':
                this.filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                this.filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'newest':
            default:
                this.filteredProducts.sort((a, b) => 
                    new Date(b.createdAt) - new Date(a.createdAt)
                );
        }
        
        this.currentPage = 1;
        this.renderProducts();
    },
    
    // Setup search
    setupSearch() {
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        
        const performSearch = () => {
            const query = searchInput.value.toLowerCase().trim();
            
            if (!query) {
                this.filteredProducts = [...this.allProducts];
            } else {
                this.filteredProducts = this.allProducts.filter(p =>
                    p.name.toLowerCase().includes(query) ||
                    p.description?.toLowerCase().includes(query) ||
                    p.category?.name.toLowerCase().includes(query) ||
                    p.brand?.name.toLowerCase().includes(query)
                );
            }
            
            this.currentPage = 1;
            App.navigateTo('products');
            this.renderProducts();
        };
        
        searchBtn?.addEventListener('click', performSearch);
        searchInput?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
    },
    
    // Setup review form
    setupReviewForm() {
        const starRating = document.getElementById('starRating');
        let selectedRating = 0;
        
        starRating?.querySelectorAll('i').forEach(star => {
            star.addEventListener('click', () => {
                selectedRating = parseInt(star.dataset.rating);
                starRating.querySelectorAll('i').forEach((s, i) => {
                    s.classList.toggle('active', i < selectedRating);
                    s.classList.toggle('fas', i < selectedRating);
                    s.classList.toggle('far', i >= selectedRating);
                });
            });
            
            star.addEventListener('mouseenter', () => {
                const rating = parseInt(star.dataset.rating);
                starRating.querySelectorAll('i').forEach((s, i) => {
                    s.classList.toggle('fas', i < rating);
                    s.classList.toggle('far', i >= rating);
                });
            });
            
            star.addEventListener('mouseleave', () => {
                starRating.querySelectorAll('i').forEach((s, i) => {
                    s.classList.toggle('fas', i < selectedRating);
                    s.classList.toggle('far', i >= selectedRating);
                });
            });
        });
        
        document.getElementById('submitReview')?.addEventListener('click', async () => {
            if (!Auth.requireAuth()) return;
            
            const comment = document.getElementById('reviewText').value.trim();
            
            if (!selectedRating) {
                App.showToast('Please select a rating', 'warning');
                return;
            }
            
            if (!comment) {
                App.showToast('Please write a review', 'warning');
                return;
            }
            
            try {
                await API.reviews.create({
                    product: this.selectedProduct._id,
                    rating: selectedRating,
                    comment
                });
                
                App.showToast('Review submitted!', 'success');
                document.getElementById('reviewText').value = '';
                selectedRating = 0;
                starRating.querySelectorAll('i').forEach(s => {
                    s.classList.remove('active', 'fas');
                    s.classList.add('far');
                });
                
                await this.loadProductReviews(this.selectedProduct._id);
            } catch (error) {
                App.showToast(error.message, 'error');
            }
        });
    }
};
