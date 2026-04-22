// src/utils/storage.js
// Get cart from localStorage
export const getCart = () => {
    const cart = localStorage.getItem('peenie_cart');
    return cart ? JSON.parse(cart) : [];
};

// Add to cart
export const addToCart = (productId, quantity = 1) => {
    let cart = getCart();
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ id: productId, quantity });
    }
    localStorage.setItem('peenie_cart', JSON.stringify(cart));
    return cart;
};

// Update cart quantity
export const updateCartQuantity = (productId, quantity) => {
    let cart = getCart();
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex !== -1) {
        if (quantity <= 0) {
            cart.splice(itemIndex, 1);
        } else {
            cart[itemIndex].quantity = quantity;
        }
        localStorage.setItem('peenie_cart', JSON.stringify(cart));
    }
    return cart;
};

// Remove from cart
export const removeFromCart = (productId) => {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('peenie_cart', JSON.stringify(cart));
    return cart;
};

// Clear cart
export const clearCart = () => {
    localStorage.removeItem('peenie_cart');
};

// Get cart count
export const getCartCount = () => {
    const cart = getCart();
    return cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
};

// Toast function placeholder
export let showToast = (message) => {
    console.log('Toast:', message);
};

export const setToastFunction = (fn) => {
    showToast = fn;
};