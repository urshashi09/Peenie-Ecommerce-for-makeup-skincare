// src/pages/AboutPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import AnnouncementBar from '../components/Layout/AnnouncementBar';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import Button from '../components/Common/Button';

const AboutPage = () => {
    return (
        <>
            <AnnouncementBar />
            <Header />
            <div className="about-page" style={{
                padding: '60px 0',
                background: 'linear-gradient(135deg, #fff 0%, #f8f6f5 100%)',
                minHeight: 'calc(100vh - 200px)'
            }}>
                <div className="container">
                    {/* Hero Section */}
                    <div className="about-hero" style={{
                        textAlign: 'center',
                        marginBottom: '60px'
                    }}>
                        <h1 style={{
                            fontSize: '3rem',
                            fontWeight: 600,
                            marginBottom: '20px',
                            fontFamily: 'var(--font-secondary)'
                        }}>About Peenie</h1>
                        <p style={{
                            fontSize: '1.2rem',
                            color: 'var(--gray-dark)',
                            maxWidth: '700px',
                            margin: '0 auto',
                            lineHeight: 1.8
                        }}>
                            India's first skincare rewards platform that helps you build consistent habits while earning real rewards.
                        </p>
                    </div>

                    {/* Mission Section */}
                    <div className="mission-section" style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '50px',
                        alignItems: 'center',
                        marginBottom: '80px'
                    }}>
                        <div>
                            <h2 style={{
                                fontSize: '2rem',
                                fontWeight: 600,
                                marginBottom: '20px',
                                fontFamily: 'var(--font-secondary)'
                            }}>Our Mission</h2>
                            <p style={{ color: 'var(--gray-dark)', lineHeight: 1.8, marginBottom: '20px' }}>
                                At Peenie, we believe that skincare should be rewarding - both for your skin and your wallet. 
                                We're on a mission to help millions of Indians build consistent skincare habits by making 
                                the journey fun, motivating, and financially rewarding.
                            </p>
                            <p style={{ color: 'var(--gray-dark)', lineHeight: 1.8 }}>
                                By combining the best Indian skincare brands with a unique rewards program, we're creating 
                                a community of skincare enthusiasts who support each other's glow-up journeys.
                            </p>
                        </div>
                        <div style={{
                            background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                            borderRadius: '20px',
                            padding: '40px',
                            color: 'white',
                            textAlign: 'center'
                        }}>
                            <i className="fas fa-quote-left" style={{ fontSize: '2rem', opacity: 0.5, marginBottom: '20px', display: 'block' }}></i>
                            <p style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '20px' }}>
                                "Consistency is the key to great skin. We're here to celebrate and reward every step of your journey."
                            </p>
                            <div>
                                <div style={{ fontWeight: 600 }}>Founder & Team</div>
                                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Peenie India</div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Section */}
                    <div className="stats-section" style={{
                        background: 'white',
                        borderRadius: '20px',
                        padding: '50px',
                        marginBottom: '80px',
                        boxShadow: 'var(--shadow-md)'
                    }}>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '40px',
                            textAlign: 'center'
                        }}>
                            <div>
                                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '10px' }}>25+</div>
                                <div style={{ fontWeight: 500 }}>Indian Brands</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>Curated for Indian skin</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '10px' }}>50k+</div>
                                <div style={{ fontWeight: 500 }}>Active Members</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>Growing every day</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '10px' }}>10L+</div>
                                <div style={{ fontWeight: 500 }}>Peenies Earned</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>Real rewards, real savings</div>
                            </div>
                        </div>
                    </div>

                    {/* Why Choose Us */}
                    <div className="why-us" style={{
                        marginBottom: '80px'
                    }}>
                        <h2 style={{
                            fontSize: '2rem',
                            fontWeight: 600,
                            textAlign: 'center',
                            marginBottom: '40px',
                            fontFamily: 'var(--font-secondary)'
                        }}>Why Choose Peenie?</h2>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '30px'
                        }}>
                            <div style={{
                                textAlign: 'center',
                                padding: '30px',
                                background: 'white',
                                borderRadius: '16px',
                                boxShadow: 'var(--shadow-sm)'
                            }}>
                                <i className="fas fa-leaf" style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '15px' }}></i>
                                <h3 style={{ marginBottom: '10px' }}>Authentic Products</h3>
                                <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>100% genuine products directly from authorized Indian brands</p>
                            </div>
                            <div style={{
                                textAlign: 'center',
                                padding: '30px',
                                background: 'white',
                                borderRadius: '16px',
                                boxShadow: 'var(--shadow-sm)'
                            }}>
                                <i className="fas fa-coins" style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '15px' }}></i>
                                <h3 style={{ marginBottom: '10px' }}>Real Rewards</h3>
                                <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>Earn Peenies on every activity, redeem for real discounts</p>
                            </div>
                            <div style={{
                                textAlign: 'center',
                                padding: '30px',
                                background: 'white',
                                borderRadius: '16px',
                                boxShadow: 'var(--shadow-sm)'
                            }}>
                                <i className="fas fa-heart" style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '15px' }}></i>
                                <h3 style={{ marginBottom: '10px' }}>Made for India</h3>
                                <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>Specially curated for Indian skin types and concerns</p>
                            </div>
                        </div>
                    </div>

                    {/* Team Section */}
                    <div className="team-section" style={{
                        marginBottom: '60px'
                    }}>
                        <h2 style={{
                            fontSize: '2rem',
                            fontWeight: 600,
                            textAlign: 'center',
                            marginBottom: '40px',
                            fontFamily: 'var(--font-secondary)'
                        }}>Our Team</h2>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '30px'
                        }}>
                            <div style={{ textAlign: 'center' }}>
                                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Team Member" style={{
                                    width: '150px',
                                    height: '150px',
                                    borderRadius: '50%',
                                    marginBottom: '15px',
                                    objectFit: 'cover'
                                }} />
                                <h3 style={{ marginBottom: '5px' }}>Priya Sharma</h3>
                                <p style={{ color: 'var(--primary)', fontSize: '0.9rem', marginBottom: '8px' }}>Founder & CEO</p>
                                <p style={{ color: 'var(--gray)', fontSize: '0.85rem' }}>Skincare enthusiast with 10+ years in beauty industry</p>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Team Member" style={{
                                    width: '150px',
                                    height: '150px',
                                    borderRadius: '50%',
                                    marginBottom: '15px',
                                    objectFit: 'cover'
                                }} />
                                <h3 style={{ marginBottom: '5px' }}>Rahul Mehta</h3>
                                <p style={{ color: 'var(--primary)', fontSize: '0.9rem', marginBottom: '8px' }}>Head of Product</p>
                                <p style={{ color: 'var(--gray)', fontSize: '0.85rem' }}>Product expert passionate about clean beauty</p>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Team Member" style={{
                                    width: '150px',
                                    height: '150px',
                                    borderRadius: '50%',
                                    marginBottom: '15px',
                                    objectFit: 'cover'
                                }} />
                                <h3 style={{ marginBottom: '5px' }}>Anjali Nair</h3>
                                <p style={{ color: 'var(--primary)', fontSize: '0.9rem', marginBottom: '8px' }}>Community Manager</p>
                                <p style={{ color: 'var(--gray)', fontSize: '0.85rem' }}>Building India's largest skincare community</p>
                            </div>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="cta" style={{
                        background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                        borderRadius: '20px',
                        padding: '60px',
                        textAlign: 'center',
                        color: 'white'
                    }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '15px' }}>Join Our Community</h2>
                        <p style={{ fontSize: '1.1rem', marginBottom: '30px', opacity: 0.9 }}>
                            Start your skincare journey today and earn rewards while you glow
                        </p>
                        <Link to="/register">
                            <Button type="outline-light" size="large">
                                Create Free Account
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
            <Footer />

            <style>{`
                @media (max-width: 768px) {
                    .mission-section, .stats-section > div, .why-us > div, .team-section > div {
                        grid-template-columns: 1fr !important;
                        gap: 30px !important;
                    }
                }
            `}</style>
        </>
    );
};

export default AboutPage;