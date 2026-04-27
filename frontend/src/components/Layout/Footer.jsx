// src/components/Layout/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer" style={{
            background: 'var(--dark)',
            color: 'var(--white)',
            padding: '60px 0 30px'
        }}>
            <div className="container">
                <div className="footer-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1fr 1fr 1fr',
                    gap: '50px',
                    marginBottom: '50px'
                }}>
                    <div className="footer-brand" style={{ maxWidth: '300px' }}>
                        <Link to="/" className="footer-logo" style={{
                            fontSize: '1.8rem',
                            fontWeight: 700,
                            fontFamily: 'var(--font-secondary)',
                            color: 'var(--white)',
                            textDecoration: 'none',
                            display: 'inline-block',
                            marginBottom: '20px'
                        }}>peenie</Link>
                        <p style={{
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: '0.9rem',
                            marginBottom: '25px',
                            lineHeight: '1.7'
                        }}>India's first skincare rewards platform. Earn while you glow with top Indian brands.</p>
                        <div className="social-links" style={{ display: 'flex', gap: '15px' }}>
                            <a href="#" style={{
                                width: '36px',
                                height: '36px',
                                background: 'rgba(255,255,255,0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--white)',
                                textDecoration: 'none',
                                transition: 'all 0.3s'
                            }}><i className="fab fa-instagram"></i></a>
                            <a href="#" style={{
                                width: '36px',
                                height: '36px',
                                background: 'rgba(255,255,255,0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--white)',
                                textDecoration: 'none',
                                transition: 'all 0.3s'
                            }}><i className="fab fa-facebook-f"></i></a>
                            <a href="#" style={{
                                width: '36px',
                                height: '36px',
                                background: 'rgba(255,255,255,0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--white)',
                                textDecoration: 'none',
                                transition: 'all 0.3s'
                            }}><i className="fab fa-twitter"></i></a>
                            <a href="#" style={{
                                width: '36px',
                                height: '36px',
                                background: 'rgba(255,255,255,0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--white)',
                                textDecoration: 'none',
                                transition: 'all 0.3s'
                            }}><i className="fab fa-youtube"></i></a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4 style={{
                            fontSize: '1rem',
                            marginBottom: '20px',
                            fontFamily: 'var(--font-primary)'
                        }}>Shop</h4>
                        <ul style={{ listStyle: 'none' }}>
                            <li style={{ marginBottom: '10px' }}><Link to="/products" style={{
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s'
                            }}>All Products</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/products?brand=dot-%26-key" style={{
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s'
                            }}>Dot & Key</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/products?brand=conscious-chemist" style={{
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s'
                            }}>Conscious Chemist</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/products?brand=the-derma-co" style={{
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s'
                            }}>The Derma Co</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/products?brand=cetaphil" style={{
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s'
                            }}>Cetaphil</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 style={{
                            fontSize: '1rem',
                            marginBottom: '20px',
                            fontFamily: 'var(--font-primary)'
                        }}>Learn</h4>
                        <ul style={{ listStyle: 'none' }}>
                            <li style={{ marginBottom: '10px' }}><Link to="/routine" style={{
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s'
                            }}>Routine Planner</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/rewards" style={{
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s'
                            }}>Rewards Program</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/skin-quiz" style={{
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s'
                            }}>Skin Quiz</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/blog" style={{
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s'
                            }}>Skincare Blog</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 style={{
                            fontSize: '1rem',
                            marginBottom: '20px',
                            fontFamily: 'var(--font-primary)'
                        }}>Support</h4>
                        <ul style={{ listStyle: 'none' }}>
                            <li style={{ marginBottom: '10px' }}><Link to="/about" style={{
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s'
                            }}>About Us</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/contact" style={{
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s'
                            }}>Contact</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/faq" style={{
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s'
                            }}>FAQ</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/shipping" style={{
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s'
                            }}>Shipping Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom" style={{
                    paddingTop: '30px',
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.85rem',
                    color: 'rgba(255,255,255,0.5)'
                }}>
                    <p>© 2024 Peenie. All rights reserved. Made in India 🇮🇳</p>
                    <div className="payment-methods" style={{ display: 'flex', gap: '15px', fontSize: '1.5rem' }}>
                        <i className="fab fa-cc-visa"></i>
                        <i className="fab fa-cc-mastercard"></i>
                        <i className="fab fa-cc-amex"></i>
                        <i className="fab fa-cc-paypal"></i>
                        <i className="fab fa-google-pay"></i>
                    </div>
                </div>
            </div>

            <style>{`
                .social-links a:hover,
                .footer-col ul li a:hover {
                    color: var(--white) !important;
                    background: var(--primary) !important;
                }
                @media (max-width: 768px) {
                    .footer-grid {
                        grid-template-columns: 1fr !important;
                        gap: 30px !important;
                    }
                    .footer-bottom {
                        flex-direction: column !important;
                        gap: 15px !important;
                        text-align: center !important;
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer;