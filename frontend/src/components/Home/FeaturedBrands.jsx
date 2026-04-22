import React from 'react';

const FeaturedBrands = () => {
    const indianBrands = [
        {
            id: 1,
            name: 'Dot & Key',
            logo: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80',
            description: 'Clean beauty, Made in India',
            founded: '2019',
            products: 85,
            badge: 'Bestseller'
        },
        {
            id: 2,
            name: 'Conscious Chemist',
            logo: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80',
            description: 'Science-backed skincare',
            founded: '2020',
            products: 45,
            badge: 'Trending'
        },
        {
            id: 3,
            name: 'The Derma Co',
            logo: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80',
            description: 'Dermatologist formulated',
            founded: '2019',
            products: 120,
            badge: 'Most Loved'
        },
        {
            id: 4,
            name: 'Cetaphil',
            logo: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80',
            description: 'Global trusted brand',
            founded: '1947',
            products: 60,
            badge: 'Global'
        },
        {
            id: 5,
            name: 'Plum Goodness',
            logo: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80',
            description: 'Vegan & Cruelty-free',
            founded: '2013',
            products: 95,
            badge: 'Vegan'
        },
        {
            id: 6,
            name: 'Minimalist',
            logo: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80',
            description: 'Clinical formulations',
            founded: '2020',
            products: 70,
            badge: 'New'
        },
        {
            id: 7,
            name: 'Mamaearth',
            logo: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80',
            description: 'Toxic-free & natural',
            founded: '2016',
            products: 150,
            badge: 'Trusted'
        },
        {
            id: 8,
            name: 'Suganda',
            logo: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80',
            description: 'Problem-solving skincare',
            founded: '2017',
            products: 35,
            badge: 'Dermatologist'
        }
    ];

    // Featured Indian brands for the homepage (top 4)
    const featuredBrands = indianBrands.slice(0, 4);

    return (
        <section className="featured-brands" style={{
            padding: '80px 0',
            background: 'linear-gradient(135deg, #fff 0%, #fff9f5 100%)'
        }}>
            <div className="container">
                {/* Section Header */}
                <div className="section-header" style={{
                    textAlign: 'center',
                    maxWidth: '700px',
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
                        🇮🇳 Proudly Indian Brands
                    </span>
                    <h2 className="section-title" style={{
                        fontSize: '2.5rem',
                        fontWeight: 600,
                        marginBottom: '15px',
                        fontFamily: 'var(--font-secondary)',
                        color: 'var(--dark)'
                    }}>
                        Shop From India's Favorites
                    </h2>
                    <p className="section-description" style={{
                        fontSize: '1rem',
                        color: 'var(--gray)',
                        lineHeight: 1.7,
                        maxWidth: '500px',
                        margin: '0 auto'
                    }}>
                        Authentic products from the most trusted Indian skincare brands
                    </p>
                </div>

                {/* Brands Grid */}
                <div className="brands-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '30px',
                    marginTop: '20px'
                }}>
                    {featuredBrands.map((brand, index) => (
                        <div 
                            key={brand.id} 
                            className="brand-card"
                            style={{
                                textAlign: 'center',
                                padding: '30px 20px',
                                background: 'var(--white)',
                                borderRadius: '20px',
                                boxShadow: 'var(--shadow-sm)',
                                transition: 'all 0.3s ease',
                                border: '1px solid var(--gray-light)',
                                cursor: 'pointer',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                            onClick={() => window.location.href = `/brand/${brand.name.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                            {/* Badge */}
                            <div className="brand-badge" style={{
                                position: 'absolute',
                                top: '15px',
                                right: '15px',
                                background: 'var(--primary)',
                                color: 'white',
                                fontSize: '0.7rem',
                                padding: '4px 10px',
                                borderRadius: '20px',
                                fontWeight: 600,
                                zIndex: 2
                            }}>
                                {brand.badge}
                            </div>

                            {/* Brand Logo */}
                            <div className="brand-logo" style={{
                                width: '100px',
                                height: '100px',
                                margin: '0 auto 20px',
                                borderRadius: '50%',
                                overflow: 'hidden',
                                background: `linear-gradient(135deg, ${index === 0 ? '#9B4B3E' : index === 1 ? '#2F5E5E' : index === 2 ? '#B86B5C' : '#5A7D7C'}20, transparent)`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'transform 0.3s ease'
                            }}>
                                <img 
                                    src={brand.logo} 
                                    alt={brand.name}
                                    style={{
                                        width: '80px',
                                        height: '80px',
                                        borderRadius: '50%',
                                        objectFit: 'cover',
                                        transition: 'transform 0.3s ease'
                                    }}
                                />
                            </div>

                            {/* Brand Name */}
                            <h3 className="brand-name" style={{
                                fontSize: '1.3rem',
                                fontWeight: 600,
                                marginBottom: '8px',
                                color: 'var(--dark)',
                                fontFamily: 'var(--font-secondary)'
                            }}>
                                {brand.name}
                            </h3>

                            {/* Brand Description */}
                            <p className="brand-description" style={{
                                fontSize: '0.85rem',
                                color: 'var(--gray)',
                                marginBottom: '12px',
                                lineHeight: 1.4
                            }}>
                                {brand.description}
                            </p>

                            {/* Brand Stats */}
                            <div className="brand-stats" style={{
                                display: 'flex',
                                justifyContent: 'center',
                                gap: '20px',
                                marginTop: '15px',
                                paddingTop: '15px',
                                borderTop: '1px solid var(--gray-light)'
                            }}>
                                <div className="stat" style={{ textAlign: 'center' }}>
                                    <span style={{
                                        display: 'block',
                                        fontSize: '1rem',
                                        fontWeight: 700,
                                        color: 'var(--primary)'
                                    }}>{brand.products}+</span>
                                    <span style={{
                                        fontSize: '0.7rem',
                                        color: 'var(--gray)'
                                    }}>Products</span>
                                </div>
                                <div className="stat" style={{ textAlign: 'center' }}>
                                    <span style={{
                                        display: 'block',
                                        fontSize: '1rem',
                                        fontWeight: 700,
                                        color: 'var(--primary)'
                                    }}>{brand.founded}</span>
                                    <span style={{
                                        fontSize: '0.7rem',
                                        color: 'var(--gray)'
                                    }}>Since</span>
                                </div>
                            </div>

                            {/* Shop Now Link */}
                            <div className="shop-link" style={{
                                marginTop: '15px',
                                opacity: 0,
                                transform: 'translateY(10px)',
                                transition: 'all 0.3s ease'
                            }}>
                                <span style={{
                                    color: 'var(--primary)',
                                    fontSize: '0.85rem',
                                    fontWeight: 500,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '5px'
                                }}>
                                    Shop Now <i className="fas fa-arrow-right"></i>
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View All Brands Button */}
                <div className="view-all-container" style={{
                    textAlign: 'center',
                    marginTop: '50px'
                }}>
                    <button 
                        className="view-all-btn"
                        onClick={() => window.location.href = '/brands'}
                        style={{
                            background: 'transparent',
                            border: '2px solid var(--primary)',
                            color: 'var(--primary)',
                            padding: '12px 32px',
                            borderRadius: '50px',
                            fontSize: '0.95rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'var(--primary)';
                            e.target.style.color = 'white';
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = 'var(--shadow-md)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.color = 'var(--primary)';
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = 'none';
                        }}
                    >
                        View All Indian Brands <i className="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>

            <style>{`
                .brand-card:hover {
                    transform: translateY(-8px);
                    box-shadow: var(--shadow-lg);
                }
                
                .brand-card:hover .brand-logo {
                    transform: scale(1.05);
                }
                
                .brand-card:hover .shop-link {
                    opacity: 1;
                    transform: translateY(0);
                }
                
                .brand-card:hover .brand-logo img {
                    transform: scale(1.1);
                }
                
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
                
                .brand-card {
                    animation: fadeInUp 0.5s ease forwards;
                    opacity: 0;
                }
                
                .brand-card:nth-child(1) { animation-delay: 0.1s; }
                .brand-card:nth-child(2) { animation-delay: 0.2s; }
                .brand-card:nth-child(3) { animation-delay: 0.3s; }
                .brand-card:nth-child(4) { animation-delay: 0.4s; }
                
                @media (max-width: 1024px) {
                    .brands-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                        gap: 25px !important;
                    }
                }
                
                @media (max-width: 640px) {
                    .brands-grid {
                        grid-template-columns: 1fr !important;
                        max-width: 320px;
                        margin: 0 auto;
                    }
                    
                    .section-title {
                        font-size: 2rem !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default FeaturedBrands;