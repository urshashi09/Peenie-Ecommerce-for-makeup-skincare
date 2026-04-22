// src/pages/CartPage.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getCart, updateCartQuantity, removeFromCart, clearCart } from '../utils/storage';
import toast from 'react-hot-toast';
import AnnouncementBar from '../components/Layout/AnnouncementBar';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import Button from '../components/Common/Button';

const CartPage = () => {
    const { currentUser, userData } = useAuth();
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(false);

    // Product data (same as homepage)
    const productsData = {
        1: { name: '72HR Hydrating Gel + Probiotics Moisturizer', brand: 'DOT & KEY', price: 445, image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
        2: { name: 'Brightening Double Cleansing Kit', brand: 'CONSCIOUS CHEMIST', price: 628, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
        3: { name: '10% Niacinamide Face Serum with Zinc', brand: 'THE DERMA CO', price: 398, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
        4: { name: 'Hydrating Foaming Face Wash', brand: 'CETAPHIL', price: 955, image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' }
    };

    useEffect(() => {
        if (!currentUser) {
            navigate('/login');
            return;
        }
        loadCart();
    }, [currentUser]);

    const loadCart = () => {
        const cartItems = getCart();
        const enrichedCart = cartItems.map(item => ({
            ...item,
            ...productsData[item.id],
            subtotal: productsData[item.id]?.price * item.quantity || 0
        }));
        setCart(enrichedCart);
    };

    const handleUpdateQuantity = (id, quantity) => {
        if (quantity < 1) {
            handleRemoveItem(id);
            return;
        }
        updateCartQuantity(id, quantity);
        loadCart();
    };

    const handleRemoveItem = (id) => {
        removeFromCart(id);
        loadCart();
        toast.success('Item removed from cart');
    };

    const handleCheckout = () => {
        if (cart.length === 0) {
            toast.error('Your cart is empty');
            return;
        }
        // Navigate to checkout
        navigate('/checkout');
    };

    const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
    const shipping = subtotal > 499 ? 0 : 40;
    const total = subtotal + shipping;
    const peeniesEarned = cart.reduce((sum, item) => sum + (10 * item.quantity), 0);

    return (
        <>
            <AnnouncementBar />
            <Header />
            <div className="cart-page" style={{
                padding: '60px 0',
                background: 'linear-gradient(135deg, #fff 0%, #f8f6f5 100%)',
                minHeight: 'calc(100vh - 200px)'
            }}>
                <div className="container">
                    <h1 style={{
                        fontSize: '2.5rem',
                        fontWeight: 600,
                        marginBottom: '30px',
                        fontFamily: 'var(--font-secondary)'
                    }}>Shopping Cart</h1>

                    {cart.length === 0 ? (
                        <div style={{
                            textAlign: 'center',
                            padding: '80px 20px',
                            background: 'white',
                            borderRadius: '20px',
                            boxShadow: 'var(--shadow-md)'
                        }}>
                            <i className="fas fa-shopping-bag" style={{ fontSize: '4rem', color: 'var(--gray-light)', marginBottom: '20px' }}></i>
                            <h2 style={{ marginBottom: '15px' }}>Your cart is empty</h2>
                            <p style={{ color: 'var(--gray)', marginBottom: '30px' }}>Looks like you haven't added anything to your cart yet</p>
                            <Link to="/products">
                                <Button type="primary">Continue Shopping</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="cart-layout" style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 350px',
                            gap: '30px'
                        }}>
                            {/* Cart Items */}
                            <div className="cart-items">
                                {cart.map((item) => (
                                    <div key={item.id} style={{
                                        display: 'flex',
                                        gap: '20px',
                                        padding: '20px',
                                        background: 'white',
                                        borderRadius: '12px',
                                        marginBottom: '15px',
                                        boxShadow: 'var(--shadow-sm)',
                                        alignItems: 'center'
                                    }}>
                                        <img src={item.image} alt={item.name} style={{
                                            width: '100px',
                                            height: '100px',
                                            borderRadius: '8px',
                                            objectFit: 'cover'
                                        }} />
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--primary)', marginBottom: '5px' }}>{item.brand}</div>
                                            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '8px' }}>{item.name}</h3>
                                            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)' }}>
                                                ₹{item.price.toLocaleString('en-IN')}
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'center' }}>
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                border: '1px solid var(--gray-light)',
                                                borderRadius: '30px',
                                                overflow: 'hidden'
                                            }}>
                                                <button
                                                    onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                                    style={{
                                                        width: '32px',
                                                        height: '36px',
                                                        border: 'none',
                                                        background: 'white',
                                                        cursor: 'pointer'
                                                    }}
                                                >−</button>
                                                <input
                                                    type="text"
                                                    value={item.quantity}
                                                    readOnly
                                                    style={{
                                                        width: '40px',
                                                        height: '36px',
                                                        border: 'none',
                                                        textAlign: 'center',
                                                        borderLeft: '1px solid var(--gray-light)',
                                                        borderRight: '1px solid var(--gray-light)'
                                                    }}
                                                />
                                                <button
                                                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                                    style={{
                                                        width: '32px',
                                                        height: '36px',
                                                        border: 'none',
                                                        background: 'white',
                                                        cursor: 'pointer'
                                                    }}
                                                >+</button>
                                            </div>
                                            <button
                                                onClick={() => handleRemoveItem(item.id)}
                                                style={{
                                                    marginTop: '10px',
                                                    background: 'none',
                                                    border: 'none',
                                                    color: 'var(--gray)',
                                                    cursor: 'pointer',
                                                    fontSize: '0.8rem'
                                                }}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                        <div style={{ textAlign: 'right', minWidth: '100px' }}>
                                            <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                                                ₹{item.subtotal.toLocaleString('en-IN')}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Order Summary */}
                            <div className="order-summary" style={{
                                background: 'white',
                                borderRadius: '16px',
                                padding: '25px',
                                boxShadow: 'var(--shadow-md)',
                                position: 'sticky',
                                top: '100px'
                            }}>
                                <h3 style={{
                                    fontSize: '1.3rem',
                                    fontWeight: 600,
                                    marginBottom: '20px',
                                    paddingBottom: '15px',
                                    borderBottom: '1px solid var(--gray-light)'
                                }}>Order Summary</h3>

                                <div style={{ marginBottom: '20px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                        <span>Subtotal</span>
                                        <span>₹{subtotal.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                        <span>Shipping</span>
                                        <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                                    </div>
                                    {subtotal < 499 && (
                                        <div style={{
                                            fontSize: '0.8rem',
                                            color: 'var(--primary)',
                                            marginTop: '5px'
                                        }}>
                                            Add ₹{(499 - subtotal).toLocaleString('en-IN')} more for free shipping
                                        </div>
                                    )}
                                </div>

                                <div style={{
                                    padding: '15px 0',
                                    borderTop: '1px solid var(--gray-light)',
                                    borderBottom: '1px solid var(--gray-light)',
                                    marginBottom: '20px'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.2rem' }}>
                                        <span>Total</span>
                                        <span style={{ color: 'var(--primary)' }}>₹{total.toLocaleString('en-IN')}</span>
                                    </div>
                                </div>

                                <div className="peenie-earn" style={{
                                    background: 'rgba(155,75,62,0.1)',
                                    padding: '12px',
                                    borderRadius: '12px',
                                    marginBottom: '20px',
                                    textAlign: 'center'
                                }}>
                                    <i className="fas fa-coins" style={{ color: 'var(--primary)', marginRight: '8px' }}></i>
                                    <span>You'll earn <strong>{peeniesEarned} Peenies</strong> on this order</span>
                                </div>

                                <Button
                                    type="primary"
                                    size="large"
                                    fullWidth
                                    onClick={handleCheckout}
                                >
                                    Proceed to Checkout
                                </Button>

                                <div className="payment-methods" style={{
                                    marginTop: '20px',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    gap: '15px',
                                    fontSize: '1.5rem',
                                    color: 'var(--gray)'
                                }}>
                                    <i className="fab fa-cc-visa"></i>
                                    <i className="fab fa-cc-mastercard"></i>
                                    <i className="fab fa-cc-amex"></i>
                                    <i className="fab fa-google-pay"></i>
                                    <i className="fab fa-phone-pay"></i>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <Footer />

            <style>{`
                @media (max-width: 768px) {
                    .cart-layout {
                        grid-template-columns: 1fr !important;
                    }
                    .cart-items > div {
                        flex-direction: column;
                        text-align: center;
                    }
                }
            `}</style>
        </>
    );
};

export default CartPage;