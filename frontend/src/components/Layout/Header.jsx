// src/components/Layout/Header.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const { currentUser, userData, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    useEffect(() => {
        const fetchCartCount = async () => {
            if (currentUser) {
                try {
                    const cartItems = await api.getCart(currentUser.uid);
                    const count = cartItems.reduce((acc, item) => acc + item.quantity, 0);
                    setCartCount(count);
                } catch (e) { console.error(e); }
            } else { setCartCount(0); }
        };

        fetchCartCount();
        window.addEventListener('cartUpdated', fetchCartCount);
        return () => window.removeEventListener('cartUpdated', fetchCartCount);
    }, [currentUser]);

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/products', label: 'Shop' },
        { path: '/routine', label: 'Routine Planner' },
        { path: '/rewards', label: 'Rewards' },
        { path: '/about', label: 'About' }
    ];

    // Shop categories with subcategories
    const shopCategories = {
        'Cleansers': [
            'Face Wash', 'Oil Cleanser', 'Micellar Water', 'Foaming Cleanser', 
            'Gel Cleanser', 'Cream Cleanser', 'Exfoliating Cleanser', 
            'Clay Cleanser', 'Powder Cleanser', 'Balm Cleanser'
        ],
        'Serums': [
            'Vitamin C Serum', 'Niacinamide Serum', 'Hyaluronic Acid Serum', 
            'Retinol Serum', 'Salicylic Acid Serum', 'Alpha Arbutin Serum', 
            'Peptide Serum', 'Ferulic Acid Serum', 'Ceramide Serum', 'AHA BHA Serum'
        ],
        'Moisturizers': [
            'Gel Moisturizer', 'Cream Moisturizer', 'Lotion', 'Night Cream', 
            'Day Cream', 'Matte Moisturizer', 'Hydrating Moisturizer', 
            'Oil-Free Moisturizer', 'Anti-Aging Cream', 'Ceramide Cream'
        ],
        'Sunscreens': [
            'SPF 30', 'SPF 50', 'SPF 50+', 'Matte Sunscreen', 'Tinted Sunscreen', 
            'Water Resistant', 'Mineral Sunscreen', 'Chemical Sunscreen', 
            'Gel Sunscreen', 'Spray Sunscreen'
        ],
        'Toners': [
            'Hydrating Toner', 'Exfoliating Toner', 'Rose Water', 'Green Tea Toner', 
            'PHA Toner', 'AHA Toner', 'BHA Toner', 'Calming Toner', 
            'Vitamin Toner', 'Herbal Toner'
        ],
        'Face Masks': [
            'Clay Mask', 'Sheet Mask', 'Gel Mask', 'Cream Mask', 'Peel Off Mask', 
            'Sleeping Mask', 'Charcoal Mask', 'Hydrating Mask', 
            'Brightening Mask', 'Purifying Mask'
        ],
        'Eye Care': [
            'Eye Cream', 'Eye Serum', 'Eye Gel', 'Under Eye Patches', 
            'Anti-Puffiness Cream', 'Dark Circle Cream', 'Fine Line Cream', 
            'Hydrating Eye Gel', 'Retinol Eye Cream', 'Vitamin C Eye Cream'
        ],
        'Lip Care': [
            'Lip Balm', 'Lip Mask', 'Lip Scrub', 'Lip Serum', 
            'Lip Oil', 'Tinted Lip Balm', 'SPF Lip Balm', 'Nourishing Lip Balm', 
            'Plumping Lip Serum', 'Moisturizing Lip Mask'
        ]
    };

    // Top Indian brands for quick navigation
    const topBrands = [
        'Dot & Key', 'Conscious Chemist', 'The Derma Co', 'Cetaphil', 
        'Plum Goodness', 'Minimalist', 'Mamaearth', 'Suganda', 
        'Earth Rhythm', 'Juicy Chemistry'
    ];

    return (
        <header style={{
            background: 'var(--white)',
            boxShadow: 'var(--shadow-sm)',
            position: 'sticky',
            top: 0,
            zIndex: 1000
        }}>
            <div style={{
                maxWidth: '1280px',
                margin: '0 auto',
                padding: '0 30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '80px'
            }}>
                {/* Logo */}
                <Link to="/" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    textDecoration: 'none'
                }}>
                    <span style={{
                        fontSize: '1.8rem',
                        fontWeight: 700,
                        fontFamily: 'var(--font-secondary)',
                        color: 'var(--primary)',
                        letterSpacing: '-0.5px'
                    }}>peenie</span>
                    <span style={{
                        fontSize: '1.5rem',
                        color: 'var(--secondary)'
                    }}>✦</span>
                </Link>

                {/* Desktop Navigation */}
                <nav style={{
                    display: 'none'
                }} className="desktop-nav">
                    <ul style={{
                        display: 'flex',
                        listStyle: 'none',
                        gap: '30px',
                        alignItems: 'center'
                    }}>
                        {navLinks.map(link => (
                            <li key={link.path}>
                                <Link 
                                    to={link.path} 
                                    style={{
                                        textDecoration: 'none',
                                        color: location.pathname === link.path ? 'var(--primary)' : 'var(--dark)',
                                        fontWeight: 500,
                                        fontSize: '0.95rem',
                                        transition: 'color 0.3s'
                                    }}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        
                        {/* Shop Mega Dropdown */}
                        <li className="dropdown" style={{ position: 'relative' }}>
                            <a href="#" style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px',
                                textDecoration: 'none',
                                color: 'var(--dark)',
                                fontWeight: 500,
                                fontSize: '0.95rem'
                            }}>
                                Shop by Category <i className="fas fa-chevron-down" style={{ fontSize: '0.75rem' }}></i>
                            </a>
                            <div className="dropdown-menu" style={{
                                position: 'absolute',
                                top: '100%',
                                left: '50%',
                                transform: 'translateX(-50%) translateY(20px)',
                                background: 'var(--white)',
                                borderRadius: '16px',
                                boxShadow: 'var(--shadow-lg)',
                                padding: '30px',
                                minWidth: '900px',
                                maxWidth: '90vw',
                                opacity: 0,
                                visibility: 'hidden',
                                transition: 'all 0.3s ease',
                                zIndex: 100,
                                border: '1px solid var(--gray-light)'
                            }}>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(4, 1fr)',
                                    gap: '25px'
                                }}>
                                    {Object.entries(shopCategories).slice(0, 4).map(([category, items]) => (
                                        <div key={category}>
                                            <h4 style={{
                                                fontSize: '0.9rem',
                                                fontWeight: 600,
                                                color: 'var(--primary)',
                                                marginBottom: '15px',
                                                letterSpacing: '0.5px',
                                                fontFamily: 'var(--font-primary)',
                                                borderBottom: '2px solid var(--primary-light)',
                                                paddingBottom: '8px'
                                            }}>{category}</h4>
                                            <ul style={{ listStyle: 'none' }}>
                                                {items.slice(0, 5).map(item => (
                                                    <li key={item} style={{ marginBottom: '8px' }}>
                                                        <Link to={`/products?category=${encodeURIComponent(category.toLowerCase())}&type=${encodeURIComponent(item.toLowerCase().replace(/\s+/g, '-'))}`} style={{
                                                            color: 'var(--dark)',
                                                            textDecoration: 'none',
                                                            fontSize: '0.85rem',
                                                            transition: 'color 0.3s',
                                                            display: 'block',
                                                            padding: '4px 0'
                                                        }}>
                                                            {item}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(4, 1fr)',
                                    gap: '25px',
                                    marginTop: '25px',
                                    paddingTop: '25px',
                                    borderTop: '1px solid var(--gray-light)'
                                }}>
                                    {Object.entries(shopCategories).slice(4, 8).map(([category, items]) => (
                                        <div key={category}>
                                            <h4 style={{
                                                fontSize: '0.9rem',
                                                fontWeight: 600,
                                                color: 'var(--primary)',
                                                marginBottom: '15px',
                                                letterSpacing: '0.5px',
                                                fontFamily: 'var(--font-primary)',
                                                borderBottom: '2px solid var(--primary-light)',
                                                paddingBottom: '8px'
                                            }}>{category}</h4>
                                            <ul style={{ listStyle: 'none' }}>
                                                {items.slice(0, 5).map(item => (
                                                    <li key={item} style={{ marginBottom: '8px' }}>
                                                        <Link to={`/products?category=${encodeURIComponent(category.toLowerCase())}&type=${encodeURIComponent(item.toLowerCase().replace(/\s+/g, '-'))}`} style={{
                                                            color: 'var(--dark)',
                                                            textDecoration: 'none',
                                                            fontSize: '0.85rem',
                                                            transition: 'color 0.3s',
                                                            display: 'block',
                                                            padding: '4px 0'
                                                        }}>
                                                            {item}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </li>

                        {/* Brands Dropdown */}
                        <li className="dropdown" style={{ position: 'relative' }}>
                            <a href="#" style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px',
                                textDecoration: 'none',
                                color: 'var(--dark)',
                                fontWeight: 500,
                                fontSize: '0.95rem'
                            }}>
                                Shop by Brands <i className="fas fa-chevron-down" style={{ fontSize: '0.75rem' }}></i>
                            </a>
                            <div className="dropdown-menu brands-menu" style={{
                                position: 'absolute',
                                top: '100%',
                                left: '50%',
                                transform: 'translateX(-50%) translateY(20px)',
                                background: 'var(--white)',
                                borderRadius: '16px',
                                boxShadow: 'var(--shadow-lg)',
                                padding: '25px',
                                minWidth: '400px',
                                opacity: 0,
                                visibility: 'hidden',
                                transition: 'all 0.3s ease',
                                zIndex: 100,
                                border: '1px solid var(--gray-light)'
                            }}>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(2, 1fr)',
                                    gap: '15px'
                                }}>
                                    {topBrands.map(brand => (
                                        <Link key={brand} to={`/products?brand=${encodeURIComponent(brand.toLowerCase().replace(/\s+/g, '-'))}`} style={{
                                            color: 'var(--dark)',
                                            textDecoration: 'none',
                                            fontSize: '0.9rem',
                                            padding: '10px 15px',
                                            borderRadius: '8px',
                                            transition: 'all 0.3s',
                                            display: 'block',
                                            background: 'var(--off-white)'
                                        }}>
                                            {brand}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </li>
                    </ul>
                </nav>

                {/* Header Actions */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px'
                }}>
                    <button style={{
                        background: 'none',
                        border: 'none',
                        fontSize: '1.2rem',
                        color: 'var(--dark)',
                        cursor: 'pointer'
                    }}><i className="fas fa-search"></i></button>
                    
                    {currentUser ? (
                        <>
                            <Link to="/dashboard" style={{
                                textDecoration: 'none',
                                fontSize: '1.2rem',
                                color: 'var(--dark)'
                            }}>
                                <i className="fas fa-user"></i>
                            </Link>
                            <Link to="/wallet" style={{
                                textDecoration: 'none',
                                fontSize: '1.2rem',
                                color: 'var(--dark)',
                                position: 'relative'
                            }}>
                                <i className="fas fa-wallet"></i>
                                <span style={{
                                    position: 'absolute',
                                    top: '-8px',
                                    right: '-12px',
                                    background: 'var(--primary)',
                                    color: 'white',
                                    fontSize: '0.7rem',
                                    padding: '2px 6px',
                                    borderRadius: '10px'
                                }}>{userData?.walletBalance || 0}</span>
                            </Link>
                            <button
                                onClick={handleLogout}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    fontSize: '0.9rem',
                                    cursor: 'pointer',
                                    color: 'var(--gray)'
                                }}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link to="/login" style={{
                            textDecoration: 'none',
                            padding: '8px 20px',
                            background: 'var(--primary)',
                            color: 'white',
                            borderRadius: '25px',
                            fontSize: '0.9rem'
                        }}>
                            Login
                        </Link>
                    )}
                    
                    <Link to="/cart" style={{
                        position: 'relative',
                        textDecoration: 'none',
                        fontSize: '1.2rem',
                        color: 'var(--dark)'
                    }}>
                        <i className="fas fa-shopping-bag"></i>
                        <span style={{
                            position: 'absolute',
                            top: '-8px',
                            right: '-8px',
                            background: 'var(--primary)',
                            color: 'white',
                            fontSize: '0.7rem',
                            width: '18px',
                            height: '18px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>{cartCount}</span>
                    </Link>
                    
                    <button 
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        style={{
                            display: 'block',
                            background: 'none',
                            border: 'none',
                            fontSize: '1.3rem',
                            cursor: 'pointer',
                            color: 'var(--dark)'
                        }}
                        className="mobile-menu-btn"
                    >
                        <i className="fas fa-bars"></i>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div style={{
                    display: 'block',
                    padding: '20px',
                    borderTop: '1px solid var(--gray-light)',
                    maxHeight: '80vh',
                    overflowY: 'auto'
                }}>
                    <ul style={{ listStyle: 'none' }}>
                        {navLinks.map(link => (
                            <li key={link.path} style={{ marginBottom: '15px' }}>
                                <Link to={link.path} style={{
                                    color: 'var(--dark)',
                                    textDecoration: 'none',
                                    fontSize: '1rem',
                                    fontWeight: 500
                                }} onClick={() => setMobileMenuOpen(false)}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        
                        <li style={{ marginTop: '15px' }}>
                            <h4 style={{ color: 'var(--primary)', marginBottom: '10px' }}>Shop by Category</h4>
                            {Object.entries(shopCategories).map(([category, items]) => (
                                <div key={category} style={{ marginBottom: '15px' }}>
                                    <h5 style={{ fontSize: '0.85rem', color: 'var(--gray)', marginBottom: '5px' }}>{category}</h5>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                        {items.map(item => (
                                            <Link key={item} to={`/products?category=${encodeURIComponent(category.toLowerCase())}&type=${encodeURIComponent(item.toLowerCase().replace(/\s+/g, '-'))}`} style={{
                                                fontSize: '0.75rem',
                                                color: 'var(--dark)',
                                                textDecoration: 'none',
                                                background: 'var(--off-white)',
                                                padding: '4px 10px',
                                                borderRadius: '20px'
                                            }}>
                                                {item}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </li>
                    </ul>
                </div>
            )}

            <style>{`
                @media (min-width: 992px) {
                    .desktop-nav {
                        display: block !important;
                    }
                    .mobile-menu-btn {
                        display: none !important;
                    }
                }
                @media (max-width: 991px) {
                    .desktop-nav {
                        display: none !important;
                    }
                    .mobile-menu-btn {
                        display: block !important;
                    }
                }
                .dropdown:hover .dropdown-menu {
                    opacity: 1 !important;
                    visibility: visible !important;
                    transform: translateX(-50%) translateY(10px) !important;
                }
                .dropdown:hover .brands-menu {
                    transform: translateX(-50%) translateY(10px) !important;
                }
                .dropdown-col ul li a:hover {
                    color: var(--primary) !important;
                    padding-left: 5px !important;
                }
                .brands-menu a:hover {
                    background: var(--primary-light) !important;
                    color: var(--primary-dark) !important;
                }
            `}</style>
        </header>
    );
};

export default Header;