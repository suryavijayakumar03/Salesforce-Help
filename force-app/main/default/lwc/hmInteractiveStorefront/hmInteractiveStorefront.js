import { LightningElement } from 'lwc';

const BASE_PRODUCTS = [
    {
        name: 'Relaxed Cotton Shirt',
        category: 'Women',
        price: 1999,
        color: 'White',
        sizes: ['XS', 'S', 'M', 'L'],
        imageStyle: 'background: linear-gradient(135deg, #f8fafc 0%, #d9e2ec 100%);'
    },
    {
        name: 'Slim Fit Chinos',
        category: 'Men',
        price: 2499,
        color: 'Beige',
        sizes: ['30', '32', '34', '36'],
        imageStyle: 'background: linear-gradient(135deg, #f6efe7 0%, #e5d5c3 100%);'
    },
    {
        name: 'Knit Midi Dress',
        category: 'Women',
        price: 2999,
        color: 'Black',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        imageStyle: 'background: linear-gradient(135deg, #2f3b52 0%, #7a869a 100%);'
    },
    {
        name: 'Oversized Denim Jacket',
        category: 'Unisex',
        price: 3599,
        color: 'Blue',
        sizes: ['S', 'M', 'L', 'XL'],
        imageStyle: 'background: linear-gradient(135deg, #8ab6d6 0%, #d8eefe 100%);'
    },
    {
        name: 'Classic Knit Sweater',
        category: 'Men',
        price: 2799,
        color: 'Olive',
        sizes: ['S', 'M', 'L'],
        imageStyle: 'background: linear-gradient(135deg, #7a8d62 0%, #dce3d2 100%);'
    },
    {
        name: 'Tailored Blazer',
        category: 'Women',
        price: 4299,
        color: 'Charcoal',
        sizes: ['S', 'M', 'L'],
        imageStyle: 'background: linear-gradient(135deg, #3f3f46 0%, #a1a1aa 100%);'
    },
    {
        name: 'Pleated Midi Skirt',
        category: 'Women',
        price: 2199,
        color: 'Navy',
        sizes: ['XS', 'S', 'M', 'L'],
        imageStyle: 'background: linear-gradient(135deg, #dbe4ff 0%, #a5b4fc 100%);'
    },
    {
        name: 'Essential Polo T-Shirt',
        category: 'Men',
        price: 1499,
        color: 'Maroon',
        sizes: ['S', 'M', 'L', 'XL'],
        imageStyle: 'background: linear-gradient(135deg, #fcd5ce 0%, #fae1dd 100%);'
    },
    {
        name: 'Cargo Utility Pants',
        category: 'Unisex',
        price: 2599,
        color: 'Khaki',
        sizes: ['30', '32', '34', '36'],
        imageStyle: 'background: linear-gradient(135deg, #e9edc9 0%, #ccd5ae 100%);'
    },
    {
        name: 'Structured Winter Coat',
        category: 'Women',
        price: 4999,
        color: 'Camel',
        sizes: ['S', 'M', 'L'],
        imageStyle: 'background: linear-gradient(135deg, #f8edeb 0%, #e8c7b7 100%);'
    }
];

const PRODUCT_IMAGES = [
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1495121605193-b116b5b09a7e?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80'
];

function buildProductCatalog(totalProducts = 100) {
    return Array.from({ length: totalProducts }, (_, index) => {
        const base = BASE_PRODUCTS[index % BASE_PRODUCTS.length];
        return {
            ...base,
            id: `hm-${String(index + 1).padStart(3, '0')}`,
            name: `${base.name} ${Math.floor(index / BASE_PRODUCTS.length) + 1}`,
            price: base.price + (index % 5) * 100,
            imageUrl: PRODUCT_IMAGES[index % PRODUCT_IMAGES.length]
        };
    });
}

const PRODUCT_CATALOG = buildProductCatalog(100);

const STEP_BROWSE = 'browse';
const STEP_CART = 'cart';
const STEP_PAYMENT = 'payment';
const STEP_SUCCESS = 'success';

export default class HmInteractiveStorefront extends LightningElement {
    products = PRODUCT_CATALOG;

    logoUrl =
        'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/H%26M-Logo.svg/512px-H%26M-Logo.svg.png';

    cart = [];

    currentStep = STEP_BROWSE;

    searchTerm = '';

    checkout = {
        fullName: 'Ananya Sharma',
        email: 'ananya.sharma@example.com',
        phone: '9876543210',
        address: '22 Park Street, Apartment 7B',
        city: 'Bengaluru',
        postalCode: '560001',
        paymentMethod: 'Card'
    };

    formErrors = {};

    placedOrderId = '';

    get isBrowseStep() {
        return this.currentStep === STEP_BROWSE;
    }

    get isCartStep() {
        return this.currentStep === STEP_CART;
    }

    get isPaymentStep() {
        return this.currentStep === STEP_PAYMENT;
    }

    get isSuccessStep() {
        return this.currentStep === STEP_SUCCESS;
    }

    get browseStepClass() {
        return this.getStepClass(STEP_BROWSE);
    }

    get cartStepClass() {
        return this.getStepClass(STEP_CART);
    }

    get paymentStepClass() {
        return this.getStepClass(STEP_PAYMENT);
    }

    get successStepClass() {
        return this.getStepClass(STEP_SUCCESS);
    }

    get filteredProducts() {
        const term = this.searchTerm.trim().toLowerCase();
        if (!term) {
            return this.products.map((product) => this.buildProductView(product));
        }

        return this.products
            .filter((product) => {
                const source = `${product.name} ${product.category} ${product.color}`.toLowerCase();
                return source.includes(term);
            })
            .map((product) => this.buildProductView(product));
    }

    get cartItems() {
        return this.cart.map((item) => ({
            ...item,
            lineTotal: this.formatCurrency(item.price * item.quantity)
        }));
    }

    get hasItemsInCart() {
        return this.cart.length > 0;
    }

    get cartCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }

    get subtotal() {
        return this.cart.reduce((total, item) => total + item.price * item.quantity, 0);
    }

    get shippingFee() {
        return this.subtotal >= 4000 || this.subtotal === 0 ? 0 : 199;
    }

    get taxAmount() {
        return Math.round(this.subtotal * 0.05);
    }

    get grandTotal() {
        return this.subtotal + this.shippingFee + this.taxAmount;
    }

    get subtotalLabel() {
        return this.formatCurrency(this.subtotal);
    }

    get shippingLabel() {
        return this.shippingFee === 0 ? 'Free' : this.formatCurrency(this.shippingFee);
    }

    get taxLabel() {
        return this.formatCurrency(this.taxAmount);
    }

    get grandTotalLabel() {
        return this.formatCurrency(this.grandTotal);
    }

    get paymentMethods() {
        return ['Card', 'UPI', 'Cash on Delivery'].map((method) => ({
            label: method,
            value: method
        }));
    }

    get canProceedToPayment() {
        return this.hasItemsInCart;
    }

    get isProceedDisabled() {
        return !this.canProceedToPayment;
    }

    get noProductsFound() {
        return this.filteredProducts.length === 0;
    }

    handleSearchChange(event) {
        this.searchTerm = event.target.value;
    }

    handleAddToCart(event) {
        const productId = event.currentTarget.dataset.id;
        const product = this.products.find((item) => item.id === productId);
        if (!product) {
            return;
        }

        const cartIndex = this.cart.findIndex((item) => item.id === product.id);
        if (cartIndex >= 0) {
            const updatedCart = [...this.cart];
            updatedCart[cartIndex] = {
                ...updatedCart[cartIndex],
                quantity: updatedCart[cartIndex].quantity + 1
            };
            this.cart = updatedCart;
            return;
        }

        this.cart = [
            ...this.cart,
            {
                id: product.id,
                name: product.name,
                category: product.category,
                price: product.price,
                selectedSize: product.sizes[0],
                quantity: 1
            }
        ];
    }

    handleIncreaseQuantity(event) {
        const productId = event.currentTarget.dataset.id;
        this.cart = this.cart.map((item) =>
            item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
    }

    handleDecreaseQuantity(event) {
        const productId = event.currentTarget.dataset.id;
        this.cart = this.cart
            .map((item) =>
                item.id === productId ? { ...item, quantity: Math.max(0, item.quantity - 1) } : item
            )
            .filter((item) => item.quantity > 0);
    }

    handleRemoveItem(event) {
        const productId = event.currentTarget.dataset.id;
        this.cart = this.cart.filter((item) => item.id !== productId);
    }

    goToCart() {
        this.currentStep = STEP_CART;
    }

    goToBrowse() {
        this.currentStep = STEP_BROWSE;
    }

    goToPayment() {
        if (!this.canProceedToPayment) {
            return;
        }
        this.currentStep = STEP_PAYMENT;
    }

    handleCheckoutChange(event) {
        const field = event.target.name;
        this.checkout = {
            ...this.checkout,
            [field]: event.target.value
        };

        if (this.formErrors[field]) {
            const nextErrors = { ...this.formErrors };
            delete nextErrors[field];
            this.formErrors = nextErrors;
        }
    }

    placeOrder() {
        const errors = this.validateCheckout();
        this.formErrors = errors;
        if (Object.keys(errors).length > 0) {
            return;
        }

        this.placedOrderId = `HM-${Date.now().toString().slice(-6)}`;
        this.cart = [];
        this.currentStep = STEP_SUCCESS;
    }

    startNewOrder() {
        this.currentStep = STEP_BROWSE;
        this.searchTerm = '';
    }

    viewSampleConfirmation() {
        if (!this.placedOrderId) {
            this.placedOrderId = 'HM-849203';
        }
        this.currentStep = STEP_SUCCESS;
    }

    get fullNameError() {
        return this.formErrors.fullName;
    }

    get emailError() {
        return this.formErrors.email;
    }

    get phoneError() {
        return this.formErrors.phone;
    }

    get addressError() {
        return this.formErrors.address;
    }

    get cityError() {
        return this.formErrors.city;
    }

    get postalCodeError() {
        return this.formErrors.postalCode;
    }

    get confirmationName() {
        return this.checkout.fullName || 'Ananya Sharma';
    }

    get confirmationEmail() {
        return this.checkout.email || 'ananya.sharma@example.com';
    }

    get confirmationPhone() {
        return this.checkout.phone || '9876543210';
    }

    get confirmationAddress() {
        const address = this.checkout.address || '22 Park Street, Apartment 7B';
        const city = this.checkout.city || 'Bengaluru';
        const postalCode = this.checkout.postalCode || '560001';
        return `${address}, ${city} - ${postalCode}`;
    }

    get confirmationPayment() {
        return this.checkout.paymentMethod || 'Card';
    }

    buildProductView(product) {
        return {
            ...product,
            formattedPrice: this.formatCurrency(product.price)
        };
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    }

    validateCheckout() {
        const errors = {};

        if (!this.checkout.fullName.trim()) {
            errors.fullName = 'Full name is required.';
        }

        if (!this.checkout.email.trim()) {
            errors.email = 'Email is required.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.checkout.email)) {
            errors.email = 'Enter a valid email address.';
        }

        if (!this.checkout.phone.trim()) {
            errors.phone = 'Phone number is required.';
        } else if (!/^[0-9]{10}$/.test(this.checkout.phone.trim())) {
            errors.phone = 'Use a valid 10-digit phone number.';
        }

        if (!this.checkout.address.trim()) {
            errors.address = 'Address is required.';
        }

        if (!this.checkout.city.trim()) {
            errors.city = 'City is required.';
        }

        if (!this.checkout.postalCode.trim()) {
            errors.postalCode = 'Postal code is required.';
        } else if (!/^[0-9]{6}$/.test(this.checkout.postalCode.trim())) {
            errors.postalCode = 'Use a valid 6-digit postal code.';
        }

        return errors;
    }

    getStepClass(step) {
        return this.currentStep === step ? 'step-chip step-chip_active' : 'step-chip';
    }
}
