import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../Common/Button';

const FeaturedProducts = ({ onAddToCart }) => {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Indian skincare products with actual MRP
    const indianProducts = [
        {
            id: 1,
            name: '72HR Hydrating Gel + Probiotics Moisturizer',
            brand: 'DOT & KEY',
            brandLogo: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
            category: 'MOISTURIZER',
            price: 445,
            mrp: 495,
            discount: 10,
            rating: 4.5,
            reviews: 1247,
            image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            description: 'Hydrating gel moisturizer with probiotics for 72hr hydration',
            skinType: ['Oily', 'Combination', 'Normal'],
            keyIngredients: ['Probiotics', 'Hyaluronic Acid', 'Ceramides'],
            inStock: true,
            badge: 'Bestseller',
            isVegan: true,
            isCrueltyFree: true
        },
        {
            id: 2,
            name: 'Brightening Double Cleansing Kit',
            brand: 'CONSCIOUS CHEMIST',
            brandLogo: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
            category: 'CLEANSER',
            price: 628,
            mrp: 898,
            discount: 30,
            rating: 4.7,
            reviews: 2341,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            description: 'Double cleansing kit with oil cleanser and face wash',
            skinType: ['All', 'Sensitive', 'Acne-prone'],
            keyIngredients: ['Niacinamide', 'Green Tea', 'Centella Asiatica'],
            inStock: true,
            badge: 'Trending',
            isVegan: true,
            isCrueltyFree: true
        },
        {
            id: 3,
            name: '10% Niacinamide Face Serum with Zinc',
            brand: 'THE DERMA CO',
            brandLogo: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
            category: 'SERUM',
            price: 398,
            mrp: 498,
            discount: 20,
            rating: 4.6,
            reviews: 3421,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            description: 'Niacinamide serum with zinc for acne control and brightening',
            skinType: ['Acne-prone', 'Oily', 'Combination'],
            keyIngredients: ['Niacinamide', 'Zinc PCA', 'Hyaluronic Acid'],
            inStock: true,
            badge: 'Most Loved',
            isVegan: true,
            isCrueltyFree: true
        },
        {
            id: 4,
            name: 'Hydrating Foaming Face Wash',
            brand: 'CETAPHIL',
            brandLogo: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
            category: 'CLEANSER',
            price: 955,
            mrp: 1050,
            discount: 9,
            rating: 4.8,
            reviews: 5678,
            image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            description: 'Gentle foaming face wash with niacinamide for sensitive skin',
            skinType: ['Sensitive', 'Dry', 'Normal'],
            keyIngredients: ['Niacinamide', 'Pro-Vitamin B5', 'Aloe Vera'],
            inStock: true,
            badge: 'Dermatologist',
            isVegan: false,
            isCrueltyFree: true
        },
        {
            id: 5,
            name: '0.2% Retinol Moisturizer Cream',
            brand: 'CONSCIOUS CHEMIST',
            brandLogo: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
            category: 'MOISTURIZER',
            price: 374,
            mrp: 649,
            discount: 42,
            rating: 4.4,
            reviews: 892,
            image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            description: 'Gentle retinol moisturizer for anti-aging and skin renewal',
            skinType: ['Mature', 'Aging', 'Normal'],
            keyIngredients: ['Retinol', 'Shea Butter', 'Vitamin E'],
            inStock: true,
            badge: 'New',
            isVegan: true,
            isCrueltyFree: true
        },
        {
            id: 6,
            name: 'Hydrating Gel Face Wash',
            brand: 'DOT & KEY',
            brandLogo: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
            category: 'CLEANSER',
            price: 295,
            mrp: 350,
            discount: 16,
            rating: 4.3,
            reviews: 1567,
            image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            description: 'Hydrating gel face wash with cucumber and green tea',
            skinType: ['Oily', 'Combination', 'Normal'],
            keyIngredients: ['Cucumber', 'Green Tea', 'Aloe Vera'],
            inStock: true,
            badge: 'Value Buy',
            isVegan: true,
            isCrueltyFree: true
        },
        {
            id: 7,
            name: '10% Vitamin C Face Serum',
            brand: 'THE DERMA CO',
            brandLogo: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
            category: 'SERUM',
            price: 449,
            mrp: 549,
            discount: 18,
            rating: 4.6,
            reviews: 2345,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            description: 'Vitamin C serum for brightening and glow',
            skinType: ['Dull', 'Aging', 'Pigmentation'],
            keyIngredients: ['Vitamin C', 'Ferulic Acid', 'Vitamin E'],
            inStock: true,
            badge: 'Bestseller',
            isVegan: true,
            isCrueltyFree: true
        },
        {
            id: 8,
            name: 'Brightening Vitamin C Serum',
            brand: 'DOT & KEY',
            brandLogo: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80',
            category: 'SERUM',
            price: 595,
            mrp: 695,
            discount: 14,
            rating: 4.5,
            reviews: 1890,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            description: 'Vitamin C brightening serum with kakadu plum',
            skinType: ['Dull', 'Pigmentation', 'All'],
            keyIngredients: ['Vitamin C', 'Kakadu Plum', 'Hyaluronic Acid'],
            inStock: true,
            badge: 'Trending',
            isVegan: true,
            isCrueltyFree: true
        }
    ];

    useEffect(() => {
        // Simulate loading delay
        setTimeout(() => {
            setProducts(indianProducts);
            setLoading(false);
        }, 500);
    }, []);

    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        return (
            <span style={{ display: 'flex', gap: '2px' }}>
                {[...Array(fullStars)].map((_, i) => (
                    <i key={`full-${i}`} className="fas fa-star" style={{ color: '#FFB800', fontSize: '0.7rem' }}></i>
                ))}
                {hasHalfStar && (
                    <i className="fas fa-star-half-alt" style={{ color: '#FFB800', fontSize: '0.7rem' }}></i>
                )}
                {[...Array(emptyStars)].map((_, i) => (
                    <i key={`empty-${i}`} className="far fa-star" style={{ color: '#FFB800', fontSize: '0.7rem' }}></i>
                ))}
            </span>
        );
    };

    if (loading) {
        return (
            <section className="featured-products" style={{ padding: '80px 0' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <div className="loading-spinner" style={{
                        width: '50px',
                        height: '50px',
                        border: '4px solid var(--gray-light)',
                        borderTop: '4px solid var(--primary)',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite',
                        margin: '50px auto'
                    }}></div>
                    <style>{`
                        @keyframes spin {
                            0% { transform: rotate(0deg); }
                            100% { transform: rotate(360deg); }
                        }
                    `}</style>
                </div>
            </section>
        );
    }

    return (
        <section className="featured-products" id="products" style={{ padding: '80px 0', background: 'var(--white)' }}>
            <div className="container">
                {/* Section Header */}
                <div className="section-header" style={{
                    textAlign: 'center',
                    maxWidth: '600px',
                    margin: '0 auto 50px'
                }}>
                    <span className="section-tag" style={{
                        display: 'inline-block',
                        fontSize: '0.85rem',
                        letterSpacing: '2px',
                        color: 'var(--primary)',
                        fontWeight: 600,
                        marginBottom: '15px',
                        textTransform: 'uppercase',
                        background: 'rgba(155,75,62,0.1)',
                        padding: '5px 15px',
                        borderRadius: '30px'
                    }}>
                        SHOP BESTSELLERS
                    </span>
                    <h2 className="section-title" style={{
                        fontSize: '2.5rem',
                        fontWeight: 600,
                        marginBottom: '15px',
                        fontFamily: 'var(--font-secondary)',
                        color: 'var(--dark)'
                    }}>
                        Featured Indian Products
                    </h2>
                    <p className="section-description" style={{
                        fontSize: '1rem',
                        color: 'var(--gray)',
                        lineHeight: 1.7,
                        maxWidth: '500px',
                        margin: '0 auto'
                    }}>
                        Earn 10 Peenies with every purchase from India's favorite brands
                    </p>
                    <a href="/products" className="view-all-link" style={{
                        display: 'inline-block',
                        marginTop: '20px',
                        textDecoration: 'none',
                        color: 'var(--primary)',
                        fontWeight: 500,
                        transition: 'all 0.3s'
                    }}>
                        View All Products <i className="fas fa-arrow-right"></i>
                    </a>
                </div>

                {/* Products Grid */}
                <div className="products-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '25px',
                    marginTop: '20px'
                }}>
                    {products.slice(0, 8).map((product, index) => (
                        <div 
                            key={product.id} 
                            className="product-card"
                            style={{
                                background: 'var(--white)',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                boxShadow: 'var(--shadow-sm)',
                                transition: 'all 0.3s ease',
                                border: '1px solid var(--gray-light)',
                                position: 'relative',
                                animation: 'fadeInUp 0.5s ease forwards',
                                opacity: 0,
                                animationDelay: `${index * 0.05}s`
                            }}
                        >
                            {/* Badge */}
                            {product.badge && (
                                <div className="product-badge" style={{
                                    position: 'absolute',
                                    top: '12px',
                                    left: '12px',
                                    background: product.badge === 'Bestseller' ? 'var(--primary)' : 
                                               product.badge === 'Trending' ? 'var(--secondary)' : 
                                               product.badge === 'New' ? '#10b981' : '#f59e0b',
                                    color: 'white',
                                    fontSize: '0.7rem',
                                    padding: '4px 10px',
                                    borderRadius: '20px',
                                    fontWeight: 600,
                                    zIndex: 2
                                }}>
                                    {product.badge}
                                </div>
                            )}

                            {/* Discount Badge */}
                            {product.discount > 0 && (
                                <div className="discount-badge" style={{
                                    position: 'absolute',
                                    top: '12px',
                                    right: '12px',
                                    background: '#ef4444',
                                    color: 'white',
                                    fontSize: '0.7rem',
                                    padding: '4px 10px',
                                    borderRadius: '20px',
                                    fontWeight: 600,
                                    zIndex: 2
                                }}>
                                    {product.discount}% OFF
                                </div>
                            )}

                            {/* Product Image */}
                            <div className="product-image" style={{
                                width: '100%',
                                aspectRatio: '1/1',
                                overflow: 'hidden',
                                background: '#f9f9f9',
                                position: 'relative'
                            }}>
                                <img 
                                    src={product.image} 
                                    alt={product.name}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        transition: 'transform 0.5s ease'
                                    }}
                                />
                                
                                {/* Quick Actions */}
                                <div className="quick-actions" style={{
                                    position: 'absolute',
                                    bottom: '-50px',
                                    left: 0,
                                    right: 0,
                                    background: 'rgba(255,255,255,0.95)',
                                    padding: '10px',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    gap: '10px',
                                    transition: 'bottom 0.3s ease'
                                }}>
                                    <button className="quick-view" onClick={() => navigate(`/product/${product.id}`)} style={{
                                        background: 'transparent',
                                        border: '1px solid var(--primary)',
                                        borderRadius: '20px',
                                        padding: '5px 12px',
                                        fontSize: '0.7rem',
                                        cursor: 'pointer',
                                        color: 'var(--primary)'
                                    }}>
                                        Quick View
                                    </button>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="product-info" style={{
                                padding: '15px 15px 20px'
                            }}>
                                {/* Brand */}
                                <div className="product-brand" style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    marginBottom: '8px'
                                }}>
                                    <img 
                                        src={product.brandLogo} 
                                        alt={product.brand}
                                        style={{
                                            width: '20px',
                                            height: '20px',
                                            borderRadius: '50%',
                                            objectFit: 'cover'
                                        }}
                                    />
                                    <span style={{
                                        fontSize: '0.7rem',
                                        fontWeight: 600,
                                        color: 'var(--primary)',
                                        textTransform: 'uppercase'
                                    }}>
                                        {product.brand}
                                    </span>
                                </div>

                                {/* Category */}
                                <div className="product-category" style={{
                                    fontSize: '0.65rem',
                                    color: 'var(--gray)',
                                    textTransform: 'uppercase',
                                    marginBottom: '5px',
                                    letterSpacing: '0.5px'
                                }}>
                                    {product.category}
                                </div>

                                {/* Product Name */}
                                <div className="product-title" style={{
                                    fontSize: '0.95rem',
                                    fontWeight: 600,
                                    margin: '5px 0 8px',
                                    lineHeight: 1.4,
                                    minHeight: '42px',
                                    color: 'var(--dark)',
                                    display: '-webkit-box',
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden'
                                }}>
                                    {product.name}
                                </div>

                                {/* Rating */}
                                <div className="product-rating" style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    marginBottom: '8px'
                                }}>
                                    {renderStars(product.rating)}
                                    <span style={{
                                        fontSize: '0.7rem',
                                        color: 'var(--gray)'
                                    }}>({product.reviews})</span>
                                </div>

                                {/* Price */}
                                <div className="product-price" style={{
                                    fontSize: '1.1rem',
                                    fontWeight: 700,
                                    color: 'var(--primary)',
                                    marginBottom: '5px'
                                }}>
                                    ₹{product.price.toLocaleString('en-IN')}
                                    <span className="product-mrp" style={{
                                        fontSize: '0.8rem',
                                        color: 'var(--gray)',
                                        textDecoration: 'line-through',
                                        marginLeft: '8px',
                                        fontWeight: 400
                                    }}>
                                        ₹{product.mrp.toLocaleString('en-IN')}
                                    </span>
                                </div>

                                {/* Peenie Points */}
                                <div className="peenie-points" style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px',
                                    marginBottom: '12px',
                                    fontSize: '0.7rem',
                                    color: 'var(--primary)',
                                    background: 'rgba(155,75,62,0.1)',
                                    padding: '4px 10px',
                                    borderRadius: '20px',
                                    width: 'fit-content'
                                }}>
                                    <i className="fas fa-coins"></i>
                                    <span>Earn 10 Peenies</span>
                                </div>

                                {/* Add to Cart Button */}
                                <Button 
                                    type="primary"
                                    size="small"
                                    fullWidth={true}
                                    icon="shopping-bag"
                                    onClick={() => onAddToCart(product.id)}
                                >
                                    Add to Cart
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Trust Badge */}
                <div className="trust-badge" style={{
                    textAlign: 'center',
                    marginTop: '50px',
                    padding: '20px',
                    background: 'var(--light)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '30px',
                    flexWrap: 'wrap'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i>
                        <span style={{ fontSize: '0.85rem' }}>100% Authentic Products</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <i className="fas fa-truck" style={{ color: 'var(--primary)' }}></i>
                        <span style={{ fontSize: '0.85rem' }}>Free Shipping on ₹499+</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <i className="fas fa-undo-alt" style={{ color: 'var(--primary)' }}></i>
                        <span style={{ fontSize: '0.85rem' }}>Easy Returns</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <i className="fas fa-gem" style={{ color: 'var(--primary)' }}></i>
                        <span style={{ fontSize: '0.85rem' }}>Earn Peenies on Every Order</span>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                .product-card:hover {
                    transform: translateY(-5px);
                    box-shadow: var(--shadow-lg);
                }
                
                .product-card:hover .product-image img {
                    transform: scale(1.05);
                }
                
                .product-card:hover .quick-actions {
                    bottom: 0 !important;
                }
                
                .view-all-link:hover {
                    gap: 8px;
                    transform: translateX(5px);
                }
                
                @media (max-width: 1024px) {
                    .products-grid {
                        grid-template-columns: repeat(3, 1fr) !important;
                        gap: 20px !important;
                    }
                }
                
                @media (max-width: 768px) {
                    .products-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                        gap: 15px !important;
                    }
                    
                    .section-title {
                        font-size: 2rem !important;
                    }
                    
                    .trust-badge {
                        flex-direction: column;
                        gap: 15px !important;
                        align-items: flex-start !important;
                    }
                }
                
                @media (max-width: 480px) {
                    .products-grid {
                        grid-template-columns: 1fr !important;
                        max-width: 320px;
                        margin: 0 auto;
                    }
                }
            `}</style>
        </section>
    );
};

export default FeaturedProducts;