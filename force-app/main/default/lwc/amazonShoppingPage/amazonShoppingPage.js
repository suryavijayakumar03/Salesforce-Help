import { LightningElement, track } from 'lwc';

// Mock Product Data
const PRODUCTS = [
    {
        id: 1,
        name: 'Premium Wireless Headphones',
        price: 149.99,
        originalPrice: 249.99,
        rating: 4.5,
        reviews: 3284,
        category: 'Electronics',
        brand: 'TechSound',
        emoji: '🎧',
        description: 'High-quality wireless headphones with noise cancellation',
        inStock: true,
        discount: 40,
        features: ['Noise Cancellation', '30-hour battery', 'Bluetooth 5.0']
    },
    {
        id: 2,
        name: 'Smart Watch Pro',
        price: 299.99,
        originalPrice: 399.99,
        rating: 4.7,
        reviews: 5120,
        category: 'Electronics',
        brand: 'TechBrand',
        emoji: '⌚',
        description: 'Advanced fitness tracking and health monitoring',
        inStock: true,
        discount: 25,
        features: ['Heart Rate Monitor', 'GPS', 'Water Resistant']
    },
    {
        id: 3,
        name: 'Ultra HD Camera',
        price: 899.99,
        originalPrice: 1299.99,
        rating: 4.8,
        reviews: 2156,
        category: 'Electronics',
        brand: 'CamPro',
        emoji: '📷',
        description: '4K video recording with advanced stabilization',
        inStock: true,
        discount: 31,
        features: ['4K Recording', 'Optical Stabilization', 'AI Focus']
    },
    {
        id: 4,
        name: 'Coffee Maker Deluxe',
        price: 79.99,
        originalPrice: 129.99,
        rating: 4.4,
        reviews: 1843,
        category: 'Home & Kitchen',
        brand: 'HomeComfort',
        emoji: '☕',
        description: 'Programmable coffee maker with thermal carafe',
        inStock: true,
        discount: 38,
        features: ['Programmable', 'Thermal Carafe', '12-cup capacity']
    },
    {
        id: 5,
        name: 'Yoga Mat Premium',
        price: 49.99,
        originalPrice: 89.99,
        rating: 4.6,
        reviews: 3921,
        category: 'Sports',
        brand: 'SportPro',
        emoji: '🧘',
        description: 'Non-slip eco-friendly yoga mat',
        inStock: true,
        discount: 44,
        features: ['Eco-Friendly', 'Non-Slip', '6mm Thickness']
    },
    {
        id: 6,
        name: 'Leather Backpack',
        price: 129.99,
        originalPrice: 199.99,
        rating: 4.5,
        reviews: 2734,
        category: 'Fashion',
        brand: 'StyleBag',
        emoji: '🎒',
        description: 'Genuine leather travel backpack',
        inStock: true,
        discount: 35,
        features: ['Genuine Leather', 'Laptop Compartment', 'USB Charging']
    },
    {
        id: 7,
        name: 'Running Shoes Elite',
        price: 139.99,
        originalPrice: 229.99,
        rating: 4.7,
        reviews: 4521,
        category: 'Sports',
        brand: 'SportPro',
        emoji: '👟',
        description: 'Professional running shoes with advanced cushioning',
        inStock: true,
        discount: 39,
        features: ['Memory Foam', 'Lightweight', 'Breathable']
    },
    {
        id: 8,
        name: 'Blender Pro 3000',
        price: 99.99,
        originalPrice: 179.99,
        rating: 4.6,
        reviews: 2187,
        category: 'Home & Kitchen',
        brand: 'HomeComfort',
        emoji: '🥤',
        description: 'High-power blender for smoothies and soups',
        inStock: true,
        discount: 44,
        features: ['1200W Power', '8 Speed', 'Self-Cleaning']
    },
    {
        id: 9,
        name: 'Wireless Speaker Boom',
        price: 199.99,
        originalPrice: 349.99,
        rating: 4.8,
        reviews: 6234,
        category: 'Electronics',
        brand: 'SoundMax',
        emoji: '🔊',
        description: 'Portable wireless speaker with 360° sound',
        inStock: true,
        discount: 43,
        features: ['360° Sound', '20-hour battery', 'Waterproof']
    },
    {
        id: 10,
        name: 'Tablet Ultra',
        price: 449.99,
        originalPrice: 699.99,
        rating: 4.6,
        reviews: 3876,
        category: 'Electronics',
        brand: 'TechBrand',
        emoji: '📱',
        description: '11-inch tablet with M-series chip',
        inStock: true,
        discount: 36,
        features: ['11-inch Display', '128GB Storage', '12MP Camera']
    },
    {
        id: 11,
        name: 'Desk Lamp LED',
        price: 59.99,
        originalPrice: 99.99,
        rating: 4.4,
        reviews: 1567,
        category: 'Home & Kitchen',
        brand: 'HomeComfort',
        emoji: '💡',
        description: 'Adjustable LED desk lamp with USB charging',
        inStock: true,
        discount: 40,
        features: ['Adjustable', 'USB Charging', 'Touch Control']
    },
    {
        id: 12,
        name: 'Book Set Philosophy',
        price: 89.99,
        originalPrice: 149.99,
        rating: 4.5,
        reviews: 892,
        category: 'Books',
        brand: 'BookWorld',
        emoji: '📚',
        description: 'Complete philosophy classics collection - 5 volumes',
        inStock: true,
        discount: 40,
        features: ['5 Volumes', 'Hardcover', 'Premium Paper']
    },
    {
        id: 13,
        name: 'Toy Robot AI',
        price: 129.99,
        originalPrice: 199.99,
        rating: 4.7,
        reviews: 2341,
        category: 'Toys',
        brand: 'FunTech',
        emoji: '🤖',
        description: 'AI-powered interactive robot with voice commands',
        inStock: false,
        discount: 35,
        features: ['Voice Control', 'AI Learning', 'Interactive Games']
    },
    {
        id: 14,
        name: 'Skincare Set Luxury',
        price: 199.99,
        originalPrice: 329.99,
        rating: 4.8,
        reviews: 4756,
        category: 'Beauty',
        brand: 'BeautyGlow',
        emoji: '💄',
        description: 'Complete luxury skincare collection - 6 products',
        inStock: true,
        discount: 39,
        features: ['Organic', 'Cruelty-Free', '6-piece set']
    },
    {
        id: 15,
        name: 'Gaming Keyboard RGB',
        price: 149.99,
        originalPrice: 249.99,
        rating: 4.6,
        reviews: 3421,
        category: 'Electronics',
        brand: 'GameGear',
        emoji: '⌨️',
        description: 'Mechanical gaming keyboard with RGB lighting',
        inStock: true,
        discount: 40,
        features: ['Mechanical Switches', 'RGB Lighting', 'Programmable']
    },
    {
        id: 16,
        name: 'Gaming Mouse Pro',
        price: 79.99,
        originalPrice: 129.99,
        rating: 4.7,
        reviews: 2891,
        category: 'Electronics',
        brand: 'GameGear',
        emoji: '🖱️',
        description: 'High-precision gaming mouse with 16K DPI',
        inStock: true,
        discount: 38,
        features: ['16K DPI', 'RGB Lighting', 'Ergonomic']
    },
    {
        id: 17,
        name: 'Fitness Tracker Band',
        price: 99.99,
        originalPrice: 169.99,
        rating: 4.5,
        reviews: 2134,
        category: 'Sports',
        brand: 'SportPro',
        emoji: '⌚',
        description: 'Waterproof fitness band with sleep tracking',
        inStock: true,
        discount: 41,
        features: ['Sleep Tracking', 'Waterproof', 'Heart Rate']
    },
    {
        id: 18,
        name: 'Office Chair Ergonomic',
        price: 299.99,
        originalPrice: 499.99,
        rating: 4.6,
        reviews: 1876,
        category: 'Home & Kitchen',
        brand: 'ComfortSeating',
        emoji: '🪑',
        description: 'Premium ergonomic office chair with lumbar support',
        inStock: true,
        discount: 40,
        features: ['Lumbar Support', 'Adjustable', 'Memory Foam']
    },
    {
        id: 19,
        name: 'Portable Charger 30K',
        price: 49.99,
        originalPrice: 89.99,
        rating: 4.4,
        reviews: 5432,
        category: 'Electronics',
        brand: 'PowerBank',
        emoji: '🔋',
        description: '30000mAh portable charger with fast charging',
        inStock: true,
        discount: 44,
        features: ['30000mAh', 'Fast Charging', 'Dual USB']
    },
    {
        id: 20,
        name: 'Sunglasses Designer',
        price: 189.99,
        originalPrice: 349.99,
        rating: 4.7,
        reviews: 1654,
        category: 'Fashion',
        brand: 'StyleBrand',
        emoji: '😎',
        description: 'UV protection polarized designer sunglasses',
        inStock: true,
        discount: 46,
        features: ['Polarized', 'UV Protection', 'Designer Brand']
    }
];

const CATEGORIES = ['Electronics', 'Home & Kitchen', 'Sports', 'Books', 'Fashion', 'Toys', 'Beauty'];
const BRANDS = ['TechSound', 'TechBrand', 'CamPro', 'HomeComfort', 'SportPro', 'StyleBag', 'SoundMax', 'GameGear', 'BeautyGlow', 'StyleBrand'];

export default class AmazonShoppingPage extends LightningElement {
    @track allProducts = PRODUCTS;
    @track filteredProducts = PRODUCTS;
    @track cart = [];
    @track wishlist = [];
    @track compareList = [];

    @track searchTerm = '';
    @track sortBy = 'featured';

    @track filters = {
        priceMin: 0,
        priceMax: 500,
        selectedCategories: [],
        selectedBrands: [],
        minRating: 0,
        inStockOnly: false
    };

    @track isCartOpen = false;
    @track isCheckoutOpen = false;
    @track isCompareOpen = false;
    @track isFilterOpen = false;

    @track cartSubtotal = 0;
    @track cartTax = 0;
    @track cartShipping = 0;
    @track cartTotal = 0;

    @track checkoutData = {
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        city: '',
        zipCode: '',
        paymentMethod: 'credit-card'
    };

    @track showSuccessMessage = false;
    @track successMessage = '';

    // Initialize component
    connectedCallback() {
        this.applyFilters();
    }

    // Search functionality
    handleSearch(event) {
        this.searchTerm = event.target.value.toLowerCase();
        this.applyFilters();
    }

    // Price range change
    handlePriceChange(event) {
        const { name, value } = event.target;
        if (name === 'priceMin') {
            this.filters.priceMin = parseFloat(value);
        } else if (name === 'priceMax') {
            this.filters.priceMax = parseFloat(value);
        }
        this.applyFilters();
    }

    // Category filter
    handleCategoryToggle(event) {
        const category = event.target.dataset.category;
        const index = this.filters.selectedCategories.indexOf(category);

        if (index > -1) {
            this.filters.selectedCategories.splice(index, 1);
        } else {
            this.filters.selectedCategories.push(category);
        }

        this.filters = { ...this.filters };
        this.applyFilters();
    }

    // Brand filter
    handleBrandToggle(event) {
        const brand = event.target.dataset.brand;
        const index = this.filters.selectedBrands.indexOf(brand);

        if (index > -1) {
            this.filters.selectedBrands.splice(index, 1);
        } else {
            this.filters.selectedBrands.push(brand);
        }

        this.filters = { ...this.filters };
        this.applyFilters();
    }

    // Rating filter
    handleRatingFilter(event) {
        this.filters.minRating = parseFloat(event.target.value);
        this.applyFilters();
    }

    // Stock filter
    handleStockFilter(event) {
        this.filters.inStockOnly = event.target.checked;
        this.applyFilters();
    }

    // Apply all filters
    applyFilters() {
        let filtered = this.allProducts.filter(product => {
            // Search filter
            if (this.searchTerm && !product.name.toLowerCase().includes(this.searchTerm)
                && !product.brand.toLowerCase().includes(this.searchTerm)
                && !product.category.toLowerCase().includes(this.searchTerm)) {
                return false;
            }

            // Price filter
            if (product.price < this.filters.priceMin || product.price > this.filters.priceMax) {
                return false;
            }

            // Category filter
            if (this.filters.selectedCategories.length > 0
                && !this.filters.selectedCategories.includes(product.category)) {
                return false;
            }

            // Brand filter
            if (this.filters.selectedBrands.length > 0
                && !this.filters.selectedBrands.includes(product.brand)) {
                return false;
            }

            // Rating filter
            if (product.rating < this.filters.minRating) {
                return false;
            }

            // Stock filter
            if (this.filters.inStockOnly && !product.inStock) {
                return false;
            }

            return true;
        });

        // Apply sorting
        filtered = this.sortProducts(filtered);
        this.filteredProducts = filtered;
    }

    // Sort products
    sortProducts(products) {
        const sorted = [...products];

        switch (this.sortBy) {
            case 'price-low':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                sorted.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                sorted.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                sorted.reverse();
                break;
            default: // featured
                break;
        }

        return sorted;
    }

    // Handle sort change
    handleSortChange(event) {
        this.sortBy = event.target.value;
        this.applyFilters();
    }

    // Reset all filters
    resetFilters() {
        this.searchTerm = '';
        this.filters = {
            priceMin: 0,
            priceMax: 500,
            selectedCategories: [],
            selectedBrands: [],
            minRating: 0,
            inStockOnly: false
        };
        this.sortBy = 'featured';
        this.applyFilters();
    }

    // Cart operations
    addToCart(event) {
        const productId = parseInt(event.target.dataset.productId);
        const product = this.allProducts.find(p => p.id === productId);

        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({ ...product, quantity: 1 });
        }

        this.cart = [...this.cart];
        this.updateCartCalculations();
    }

    removeFromCart(event) {
        const productId = parseInt(event.target.dataset.productId);
        this.cart = this.cart.filter(item => item.id !== productId);
        this.updateCartCalculations();
    }

    updateCartQuantity(event) {
        const productId = parseInt(event.target.dataset.productId);
        const quantity = parseInt(event.target.value);

        const item = this.cart.find(i => i.id === productId);
        if (item && quantity > 0) {
            item.quantity = quantity;
            this.cart = [...this.cart];
            this.updateCartCalculations();
        }
    }

    updateCartCalculations() {
        this.cartSubtotal = this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        this.cartTax = this.cartSubtotal * 0.08; // 8% tax
        this.cartShipping = this.cartSubtotal > 50 ? 0 : 5.99; // Free shipping over $50
        this.cartTotal = this.cartSubtotal + this.cartTax + this.cartShipping;
    }

    getCartItemCount() {
        return this.cart.reduce((total, item) => total + item.quantity, 0);
    }

    // Wishlist operations
    toggleWishlist(event) {
        const productId = parseInt(event.target.dataset.productId);
        const index = this.wishlist.findIndex(id => id === productId);

        if (index > -1) {
            this.wishlist.splice(index, 1);
        } else {
            this.wishlist.push(productId);
        }

        this.wishlist = [...this.wishlist];
    }

    // Comparison operations
    addToCompare(event) {
        const productId = parseInt(event.target.dataset.productId);
        const product = this.allProducts.find(p => p.id === productId);

        if (this.compareList.length < 4 && !this.compareList.find(p => p.id === productId)) {
            this.compareList.push(product);
            this.compareList = [...this.compareList];
        }
    }

    removeFromCompare(event) {
        const productId = parseInt(event.target.dataset.productId);
        this.compareList = this.compareList.filter(p => p.id !== productId);
    }

    // Modal operations
    openCart() {
        this.isCartOpen = true;
    }

    closeCart() {
        this.isCartOpen = false;
    }

    openCheckout() {
        this.isCheckoutOpen = true;
    }

    closeCheckout() {
        this.isCheckoutOpen = false;
    }

    openCompare() {
        this.isCompareOpen = true;
    }

    closeCompare() {
        this.isCompareOpen = false;
    }

    toggleFilterDrawer() {
        this.isFilterOpen = !this.isFilterOpen;
    }

    closeFilterDrawer() {
        this.isFilterOpen = false;
    }

    // Checkout operations
    handleCheckoutInputChange(event) {
        const { name, value } = event.target;
        this.checkoutData[name] = value;
        this.checkoutData = { ...this.checkoutData };
    }

    handlePaymentMethodChange(event) {
        this.checkoutData.paymentMethod = event.target.value;
    }

    placeOrder() {
        // Validate form
        if (!this.checkoutData.firstName || !this.checkoutData.lastName ||
            !this.checkoutData.email || !this.checkoutData.address) {
            alert('Please fill in all required fields');
            return;
        }

        // Show success message
        this.successMessage = `Order placed successfully for ${this.checkoutData.firstName}! Order total: $${this.cartTotal.toFixed(2)}`;
        this.showSuccessMessage = true;

        // Reset cart and checkout
        setTimeout(() => {
            this.cart = [];
            this.cartSubtotal = 0;
            this.cartTax = 0;
            this.cartShipping = 0;
            this.cartTotal = 0;
            this.checkoutData = {
                firstName: '',
                lastName: '',
                email: '',
                address: '',
                city: '',
                zipCode: '',
                paymentMethod: 'credit-card'
            };
            this.isCheckoutOpen = false;
            this.showSuccessMessage = false;
        }, 2000);
    }

    // Getters
    get categories() {
        return CATEGORIES;
    }

    get brands() {
        return BRANDS;
    }

    get hasCompareItems() {
        return this.compareList.length > 0;
    }

    get cartItemsCount() {
        return this.getCartItemCount();
    }

    get filtersClass() {
        return this.isFilterOpen ? 'filters-sidebar filters-open' : 'filters-sidebar';
    }

    get isCreditCardSelected() {
        return this.checkoutData.paymentMethod === 'credit-card';
    }

    get isDebitCardSelected() {
        return this.checkoutData.paymentMethod === 'debit-card';
    }

    get isPayPalSelected() {
        return this.checkoutData.paymentMethod === 'paypal';
    }
}