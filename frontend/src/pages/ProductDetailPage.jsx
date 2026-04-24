// src/pages/ProductDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';
import AnnouncementBar from '../components/Layout/AnnouncementBar';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';

const ProductDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [addingToCart, setAddingToCart] = useState(false);

    useEffect(() => {
        loadProduct();
    }, [id]);

    const loadProduct = async () => {
        setLoading(true);
        try {
            const data = await api.getProductById(id);
            if (data) {
                setProduct(data);
            } else {
                navigate('/products');
            }
        } catch (error) {
            console.error('Error loading product:', error);
            navigate('/products');
        }
        setLoading(false);
    };
// Add this function to ProductDetailPage.jsx
const handlePurchase = async () => {
    // After successful purchase, record it
    const purchases = JSON.parse(localStorage.getItem(`purchases_${currentUser.uid}`) || '[]');
    purchases.push({
        productId: product.id,
        productName: product.name,
        purchaseDate: new Date().toISOString()
    });
    localStorage.setItem(`purchases_${currentUser.uid}`, JSON.stringify(purchases));
    
    toast.success('Purchase successful! Your routine planner is now unlocked!');
    navigate('/routine');
};
    const handleAddToCart = async () => {
        if (!currentUser) {
            toast.error('Please login to add items to cart');
            navigate('/login');
            return;
        }

        setAddingToCart(true);
        try {
            await api.addToCart(currentUser.uid, product.id, quantity);
            window.dispatchEvent(new Event('cartUpdated'));
            toast.success(`Added ${quantity} item(s) to cart! +${quantity * 10} Peenies will be added after purchase`);
        } catch (error) {
            toast.error('Failed to add to cart');
        }
        setAddingToCart(false);
    };

    if (loading) {
        return (
            <>
                <AnnouncementBar />
                <Header />
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                    <div className="spinner"></div>
                </div>
                <Footer />
            </>
        );
    }

    if (!product) return null;

    return (
        <>
            <AnnouncementBar />
            <Header />
            <div style={{
                padding: '40px 0 80px',
                background: 'linear-gradient(135deg, #fff 0%, #f8f6f5 100%)'
            }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '50px'
                    }}>
                        {/* Product Image */}
                        <div>
                            <div style={{
                                width: '100%',
                                aspectRatio: '1/1',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                background: '#f5f5f5',
                                boxShadow: 'var(--shadow-md)'
                            }}>
                                <img 
                                    src={product.image_url || 'https://via.placeholder.com/600x600/f5f5f5/cccccc?text=No+Image'} 
                                    alt={product.name}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />
                            </div>
                        </div>

                        {/* Product Info */}
                        <div>
                            <div style={{
                                fontSize: '0.85rem',
                                fontWeight: 600,
                                color: 'var(--primary)',
                                letterSpacing: '1px',
                                marginBottom: '10px'
                            }}>{product.brand}</div>
                            <h1 style={{
                                fontSize: '2rem',
                                fontWeight: 600,
                                marginBottom: '15px',
                                fontFamily: 'var(--font-secondary)'
                            }}>{product.name}</h1>
                            
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                marginBottom: '20px'
                            }}>
                                <div style={{ color: '#FFB800' }}>
                                    {'★'.repeat(Math.floor(product.rating || 4))}
                                    {'☆'.repeat(5 - Math.floor(product.rating || 4))}
                                </div>
                                <span style={{ color: 'var(--gray)' }}>({product.reviews || 0} reviews)</span>
                            </div>

                            <div style={{ marginBottom: '25px' }}>
                                <span style={{
                                    fontSize: '2rem',
                                    fontWeight: 700,
                                    color: 'var(--primary)'
                                }}>₹{product.price}</span>
                                {product.mrp && product.mrp > product.price && (
                                    <>
                                        <span style={{
                                            fontSize: '1rem',
                                            color: 'var(--gray)',
                                            textDecoration: 'line-through',
                                            marginLeft: '12px'
                                        }}>₹{product.mrp}</span>
                                        <span style={{
                                            fontSize: '0.9rem',
                                            color: '#10b981',
                                            marginLeft: '12px'
                                        }}>{Math.round(((product.mrp - product.price) / product.mrp) * 100)}% OFF</span>
                                    </>
                                )}
                            </div>

                            <div style={{
                                background: 'rgba(216,201,182,0.2)',
                                padding: '12px 15px',
                                borderRadius: '12px',
                                marginBottom: '25px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px'
                            }}>
                                <i className="fas fa-coins" style={{ color: 'var(--primary)', fontSize: '1.2rem' }}></i>
                                <span>Earn <strong>{product.peenie_points || 10} Peenies</strong> with this purchase</span>
                            </div>

                            <div style={{ marginBottom: '25px' }}>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '10px' }}>Description</h3>
                                <p style={{ color: 'var(--gray-dark)', lineHeight: 1.6 }}>{product.description}</p>
                            </div>

                            {product.ingredients && (
                                <div style={{ marginBottom: '25px', padding: '15px', background: '#f9f9f9', borderRadius: '12px' }}>
                                    <h3 style={{ fontSize: '1rem', marginBottom: '8px' }}>Key Ingredients</h3>
                                    <p style={{ color: 'var(--gray-dark)', fontSize: '0.9rem' }}>{product.ingredients}</p>
                                </div>
                            )}

                            <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    border: '1px solid var(--gray-light)',
                                    borderRadius: '50px',
                                    overflow: 'hidden'
                                }}>
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        style={{
                                            width: '40px',
                                            height: '45px',
                                            border: 'none',
                                            background: 'white',
                                            cursor: 'pointer',
                                            fontSize: '1.2rem'
                                        }}
                                    >−</button>
                                    <input
                                        type="text"
                                        value={quantity}
                                        readOnly
                                        style={{
                                            width: '50px',
                                            height: '45px',
                                            border: 'none',
                                            textAlign: 'center',
                                            fontWeight: 500,
                                            borderLeft: '1px solid var(--gray-light)',
                                            borderRight: '1px solid var(--gray-light)'
                                        }}
                                    />
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        style={{
                                            width: '40px',
                                            height: '45px',
                                            border: 'none',
                                            background: 'white',
                                            cursor: 'pointer',
                                            fontSize: '1.2rem'
                                        }}
                                    >+</button>
                                </div>
                                <button
                                    onClick={handleAddToCart}
                                    disabled={addingToCart}
                                    style={{
                                        flex: 1,
                                        padding: '0 25px',
                                        background: 'var(--primary)',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '50px',
                                        fontWeight: 600,
                                        fontSize: '0.95rem',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s'
                                    }}
                                >
                                    {addingToCart ? 'Adding...' : 'Add to Cart'}
                                </button>
                                <button style={{
                                    width: '45px',
                                    height: '45px',
                                    borderRadius: '50%',
                                    border: '1px solid var(--gray-light)',
                                    background: 'white',
                                    cursor: 'pointer',
                                    fontSize: '1.2rem'
                                }}>
                                    <i className="far fa-heart"></i>
                                </button>
                            </div>

                            <div style={{
                                borderTop: '1px solid var(--gray-light)',
                                paddingTop: '20px'
                            }}>
                                <p><strong>Category:</strong> {product.category_name || product.category}</p>
                                <p><strong>In Stock:</strong> {product.stock_quantity > 0 ? 'Yes' : 'No'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default ProductDetailPage;