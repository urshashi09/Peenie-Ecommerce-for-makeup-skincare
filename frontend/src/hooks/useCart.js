import { useState, useEffect } from 'react';
import { getCart, getCartCount, addToCart as addToCartUtil } from '../utils/storage';

export const useCart = () => {
    const [cartCount, setCartCount] = useState(0);
    const [cart, setCart] = useState([]);

    const loadCart = () => {
        setCart(getCart());
        setCartCount(getCartCount());
    };

    const addToCart = (productId) => {
        addToCartUtil(productId);
        loadCart();
    };

    useEffect(() => {
        loadCart();
    }, []);

    return { cart, cartCount, addToCart, loadCart };
};