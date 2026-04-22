// src/components/Home/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="hero" style={{
            padding: '60px 0 80px',
            background: 'linear-gradient(135deg, var(--off-white) 0%, var(--white) 100%)',
            overflow: 'hidden'
        }}>
            <div className="container">
                <div className="hero-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '50px',
                    alignItems: 'center'
                }}>
                    <div className="hero-content">
                        <span className="hero-subtitle" style={{
                            display: 'inline-block',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            letterSpacing: '2px',
                            color: 'var(--primary)',
                            textTransform: 'uppercase',
                            marginBottom: '20px'
                        }}>🇮🇳 MADE FOR INDIAN SKIN</span>
                        <h1 className="hero-title" style={{
                            fontSize: '3.5rem',
                            lineHeight: '1.1',
                            marginBottom: '25px',
                            fontFamily: 'var(--font-secondary)'
                        }}>
                            Earn While You<br />
                            <span className="gradient-text" style={{
                                background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            }}>Glow</span>
                        </h1>
                        <p className="hero-description" style={{
                            color: 'var(--gray)',
                            fontSize: '1.1rem',
                            marginBottom: '30px',
                            maxWidth: '500px'
                        }}>
                            India's first skincare platform that rewards you for consistency. 
                            Earn Peenies with every routine from top Indian brands.
                        </p>

                        <div className="hero-stats" style={{
                            display: 'flex',
                            gap: '40px',
                            marginBottom: '35px'
                        }}>
                            <div className="stat" style={{ display: 'flex', flexDirection: 'column' }}>
                                <span className="stat-value" style={{
                                    fontSize: '1.8rem',
                                    fontWeight: 700,
                                    color: 'var(--dark)',
                                    fontFamily: 'var(--font-secondary)'
                                }}>25+</span>
                                <span className="stat-label" style={{
                                    fontSize: '0.85rem',
                                    color: 'var(--gray)'
                                }}>Indian Brands</span>
                            </div>
                            <div className="stat" style={{ display: 'flex', flexDirection: 'column' }}>
                                <span className="stat-value" style={{
                                    fontSize: '1.8rem',
                                    fontWeight: 700,
                                    color: 'var(--dark)',
                                    fontFamily: 'var(--font-secondary)'
                                }}>50k+</span>
                                <span className="stat-label" style={{
                                    fontSize: '0.85rem',
                                    color: 'var(--gray)'
                                }}>Happy Customers</span>
                            </div>
                            <div className="stat" style={{ display: 'flex', flexDirection: 'column' }}>
                                <span className="stat-value" style={{
                                    fontSize: '1.8rem',
                                    fontWeight: 700,
                                    color: 'var(--dark)',
                                    fontFamily: 'var(--font-secondary)'
                                }}>10L+</span>
                                <span className="stat-label" style={{
                                    fontSize: '0.85rem',
                                    color: 'var(--gray)'
                                }}>Peenies Earned</span>
                            </div>
                        </div>

                        <div className="hero-actions" style={{
                            display: 'flex',
                            gap: '15px'
                        }}>
                            <Link to="/routine" className="btn btn-primary" style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '12px 28px',
                                borderRadius: '50px',
                                fontWeight: 500,
                                fontSize: '0.95rem',
                                textDecoration: 'none',
                                background: 'var(--primary)',
                                color: 'var(--white)',
                                transition: 'all 0.3s ease'
                            }}>
                                How It Works <i className="fas fa-arrow-right"></i>
                            </Link>
                            <Link to="/products" className="btn btn-outline" style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '12px 28px',
                                borderRadius: '50px',
                                fontWeight: 500,
                                fontSize: '0.95rem',
                                textDecoration: 'none',
                                background: 'transparent',
                                color: 'var(--dark)',
                                border: '1.5px solid var(--gray-light)',
                                transition: 'all 0.3s ease'
                            }}>
                                Shop Indian Brands
                            </Link>
                        </div>
                    </div>

                    <div className="hero-visual" style={{ position: 'relative' }}>
                        <div className="hero-image-wrapper" style={{
                            position: 'relative',
                            borderRadius: '20px',
                            overflow: 'hidden',
                            boxShadow: 'var(--shadow-lg)'
                        }}>
                            <img 
                                src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                                alt="Skincare" 
                                className="hero-image" 
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    display: 'block',
                                    transition: 'transform 0.5s ease'
                                }}
                            />
                            
                            <div className="floating-card card-1" style={{
                                position: 'absolute',
                                top: '10%',
                                left: '0%',
                                background: 'rgba(255,255,255,0.95)',
                                backdropFilter: 'blur(10px)',
                                padding: '12px 18px',
                                borderRadius: '50px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                boxShadow: 'var(--shadow-md)',
                                animation: 'float 3s ease-in-out infinite'
                            }}>
                                <i className="fas fa-check-circle" style={{ fontSize: '1.2rem', color: 'var(--primary)' }}></i>
                                <div className="card-info" style={{ display: 'flex', flexDirection: 'column' }}>
                                    <span className="card-label" style={{ fontSize: '0.7rem', color: 'var(--gray)' }}>Routine Complete</span>
                                    <span className="card-value" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--dark)' }}>+2 Peenies</span>
                                </div>
                            </div>
                            
                            <div className="floating-card card-2" style={{
                                position: 'absolute',
                                bottom: '15%',
                                right: '10%',
                                background: 'rgba(255,255,255,0.95)',
                                backdropFilter: 'blur(10px)',
                                padding: '12px 18px',
                                borderRadius: '50px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                boxShadow: 'var(--shadow-md)',
                                animation: 'float 3s ease-in-out infinite',
                                animationDelay: '0.5s'
                            }}>
                                <i className="fas fa-camera" style={{ fontSize: '1.2rem', color: 'var(--primary)' }}></i>
                                <div className="card-info" style={{ display: 'flex', flexDirection: 'column' }}>
                                    <span className="card-label" style={{ fontSize: '0.7rem', color: 'var(--gray)' }}>Day 7 Photo</span>
                                    <span className="card-value" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--dark)' }}>+9 Peenies</span>
                                </div>
                            </div>
                            
                            <div className="floating-card card-3" style={{
                                position: 'absolute',
                                top: '40%',
                                right: '-1%',
                                background: 'rgba(255,255,255,0.95)',
                                backdropFilter: 'blur(10px)',
                                padding: '12px 18px',
                                borderRadius: '50px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                boxShadow: 'var(--shadow-md)',
                                animation: 'float 3s ease-in-out infinite',
                                animationDelay: '1s'
                            }}>
                                <i className="fas fa-fire" style={{ fontSize: '1.2rem', color: 'var(--primary)' }}></i>
                                <div className="card-info" style={{ display: 'flex', flexDirection: 'column' }}>
                                    <span className="card-label" style={{ fontSize: '0.7rem', color: 'var(--gray)' }}>7 Day Streak</span>
                                    <span className="card-value" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--dark)' }}>+10 Peenies</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                
                .hero-image-wrapper:hover .hero-image {
                    transform: scale(1.05);
                }
                
                @media (max-width: 768px) {
                    .hero-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .hero-visual {
                        order: -1;
                    }
                    .hero-title {
                        font-size: 2.2rem !important;
                    }
                    .floating-card {
                        display: none;
                    }
                    .hero-stats {
                        flex-direction: column;
                        gap: 20px;
                    }
                    .hero-actions {
                        flex-direction: column;
                    }
                    .btn {
                        width: 100%;
                        justify-content: center;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;