// src/pages/RewardsPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import AnnouncementBar from '../components/Layout/AnnouncementBar';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import Button from '../components/Common/Button';

const RewardsPage = () => {
    const milestones = [
        { day: 1, points: 5, description: 'Upload your first progress photo' },
        { day: 7, points: 9, description: 'One week of consistency' },
        { day: 14, points: 14, description: 'Two weeks of tracking' },
        { day: 30, points: 25, description: 'One month milestone!' }
    ];

    const streaks = [
        { days: 7, points: 10, description: '7-day streak bonus' },
        { days: 30, points: 25, description: '30-day streak bonus' }
    ];

    const purchases = [
        { action: 'Per product', points: 10, description: 'Every product you buy' },
        { action: 'First purchase', points: 50, description: 'Welcome bonus' },
        { action: 'Product review', points: 5, description: 'Share your experience' }
    ];

    return (
        <>
            <AnnouncementBar />
            <Header />
            <div className="rewards-page" style={{
                padding: '60px 0',
                background: 'linear-gradient(135deg, #fff 0%, #f8f6f5 100%)',
                minHeight: 'calc(100vh - 200px)'
            }}>
                <div className="container">
                    <div className="rewards-header" style={{
                        textAlign: 'center',
                        marginBottom: '50px'
                    }}>
                        <h1 style={{
                            fontSize: '2.5rem',
                            fontWeight: 600,
                            marginBottom: '15px',
                            fontFamily: 'var(--font-secondary)'
                        }}>Peenie Rewards Program</h1>
                        <p style={{ fontSize: '1.1rem', color: 'var(--gray)', maxWidth: '600px', margin: '0 auto' }}>
                            Earn Peenies for every skincare activity and redeem them for discounts on your favorite products
                        </p>
                    </div>

                    {/* Conversion Rate */}
                    <div className="conversion-rate-card" style={{
                        background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                        borderRadius: '20px',
                        padding: '40px',
                        color: 'white',
                        textAlign: 'center',
                        marginBottom: '50px',
                        boxShadow: 'var(--shadow-lg)'
                    }}>
                        <h2 style={{ fontSize: '1.8rem', marginBottom: '15px' }}>100 Peenies = ₹100 Discount</h2>
                        <p style={{ fontSize: '1rem', opacity: 0.9 }}>Maximum discount ₹1000 per order</p>
                        <Link to="/products">
                            <Button type="outline-light" style={{ marginTop: '20px' }}>
                                Shop Now & Earn
                            </Button>
                        </Link>
                    </div>

                    <div className="rewards-grid" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '30px',
                        marginBottom: '50px'
                    }}>
                        {/* Photo Milestones */}
                        <div className="reward-category" style={{
                            background: 'white',
                            borderRadius: '20px',
                            padding: '30px',
                            boxShadow: 'var(--shadow-md)'
                        }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                marginBottom: '25px',
                                paddingBottom: '15px',
                                borderBottom: '2px solid var(--light)'
                            }}>
                                <i className="fas fa-camera" style={{ fontSize: '1.8rem', color: 'var(--primary)' }}></i>
                                <h2 style={{ fontSize: '1.3rem', fontWeight: 600 }}>Photo Milestones</h2>
                            </div>
                            {milestones.map((m, idx) => (
                                <div key={idx} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '12px 0',
                                    borderBottom: '1px dashed var(--gray-light)'
                                }}>
                                    <div>
                                        <div style={{ fontWeight: 500 }}>Day {m.day}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>{m.description}</div>
                                    </div>
                                    <span style={{
                                        background: 'rgba(155,75,62,0.1)',
                                        padding: '4px 12px',
                                        borderRadius: '20px',
                                        color: 'var(--primary)',
                                        fontWeight: 600
                                    }}>+{m.points}</span>
                                </div>
                            ))}
                            <div style={{
                                marginTop: '15px',
                                padding: '12px',
                                background: 'var(--light)',
                                borderRadius: '12px',
                                textAlign: 'center',
                                fontWeight: 600
                            }}>
                                Total: 53 Peenies
                            </div>
                        </div>

                        {/* Routine Streaks */}
                        <div className="reward-category" style={{
                            background: 'white',
                            borderRadius: '20px',
                            padding: '30px',
                            boxShadow: 'var(--shadow-md)'
                        }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                marginBottom: '25px',
                                paddingBottom: '15px',
                                borderBottom: '2px solid var(--light)'
                            }}>
                                <i className="fas fa-calendar-check" style={{ fontSize: '1.8rem', color: 'var(--primary)' }}></i>
                                <h2 style={{ fontSize: '1.3rem', fontWeight: 600 }}>Routine Streaks</h2>
                            </div>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '12px 0',
                                borderBottom: '1px dashed var(--gray-light)'
                            }}>
                                <div>
                                    <div style={{ fontWeight: 500 }}>Daily Login</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>Complete at least one step</div>
                                </div>
                                <span style={{
                                    background: 'rgba(155,75,62,0.1)',
                                    padding: '4px 12px',
                                    borderRadius: '20px',
                                    color: 'var(--primary)',
                                    fontWeight: 600
                                }}>+2</span>
                            </div>
                            {streaks.map((s, idx) => (
                                <div key={idx} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '12px 0',
                                    borderBottom: '1px dashed var(--gray-light)'
                                }}>
                                    <div>
                                        <div style={{ fontWeight: 500 }}>{s.days}-Day Streak</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>{s.description}</div>
                                    </div>
                                    <span style={{
                                        background: 'rgba(155,75,62,0.1)',
                                        padding: '4px 12px',
                                        borderRadius: '20px',
                                        color: 'var(--primary)',
                                        fontWeight: 600
                                    }}>+{s.points}</span>
                                </div>
                            ))}
                            <div style={{
                                marginTop: '15px',
                                padding: '12px',
                                background: 'var(--light)',
                                borderRadius: '12px',
                                textAlign: 'center',
                                fontWeight: 600
                            }}>
                                Monthly Potential: 37+ Peenies
                            </div>
                        </div>

                        {/* Purchase Rewards */}
                        <div className="reward-category" style={{
                            background: 'white',
                            borderRadius: '20px',
                            padding: '30px',
                            boxShadow: 'var(--shadow-md)'
                        }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                marginBottom: '25px',
                                paddingBottom: '15px',
                                borderBottom: '2px solid var(--light)'
                            }}>
                                <i className="fas fa-shopping-bag" style={{ fontSize: '1.8rem', color: 'var(--primary)' }}></i>
                                <h2 style={{ fontSize: '1.3rem', fontWeight: 600 }}>Purchase Rewards</h2>
                            </div>
                            {purchases.map((p, idx) => (
                                <div key={idx} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '12px 0',
                                    borderBottom: '1px dashed var(--gray-light)'
                                }}>
                                    <div>
                                        <div style={{ fontWeight: 500 }}>{p.action}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>{p.description}</div>
                                    </div>
                                    <span style={{
                                        background: 'rgba(155,75,62,0.1)',
                                        padding: '4px 12px',
                                        borderRadius: '20px',
                                        color: 'var(--primary)',
                                        fontWeight: 600
                                    }}>+{p.points}</span>
                                </div>
                            ))}
                            <div style={{
                                marginTop: '15px',
                                padding: '12px',
                                background: 'var(--light)',
                                borderRadius: '12px',
                                textAlign: 'center',
                                fontWeight: 600
                            }}>
                                Per Order: Up to 65+ Peenies
                            </div>
                        </div>
                    </div>

                    {/* How to Use Section */}
                    <div className="how-to-use" style={{
                        background: 'white',
                        borderRadius: '20px',
                        padding: '40px',
                        boxShadow: 'var(--shadow-md)',
                        marginBottom: '50px'
                    }}>
                        <h2 style={{
                            fontSize: '1.8rem',
                            marginBottom: '25px',
                            textAlign: 'center',
                            fontFamily: 'var(--font-secondary)'
                        }}>How to Redeem</h2>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '30px',
                            textAlign: 'center'
                        }}>
                            <div>
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    background: 'rgba(155,75,62,0.1)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 15px',
                                    fontSize: '1.5rem',
                                    color: 'var(--primary)'
                                }}>
                                    1
                                </div>
                                <h3 style={{ marginBottom: '10px' }}>Earn Peenies</h3>
                                <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>Complete routines, upload photos, and make purchases</p>
                            </div>
                            <div>
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    background: 'rgba(155,75,62,0.1)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 15px',
                                    fontSize: '1.5rem',
                                    color: 'var(--primary)'
                                }}>
                                    2
                                </div>
                                <h3 style={{ marginBottom: '10px' }}>Go to Wallet</h3>
                                <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>Check your balance in the Peenie Wallet</p>
                            </div>
                            <div>
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    background: 'rgba(155,75,62,0.1)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 15px',
                                    fontSize: '1.5rem',
                                    color: 'var(--primary)'
                                }}>
                                    3
                                </div>
                                <h3 style={{ marginBottom: '10px' }}>Redeem at Checkout</h3>
                                <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>Apply your Peenies for instant discounts</p>
                            </div>
                        </div>
                    </div>

                    {/* FAQ */}
                    <div className="faq" style={{
                        background: 'white',
                        borderRadius: '20px',
                        padding: '40px',
                        boxShadow: 'var(--shadow-md)'
                    }}>
                        <h2 style={{
                            fontSize: '1.8rem',
                            marginBottom: '25px',
                            textAlign: 'center',
                            fontFamily: 'var(--font-secondary)'
                        }}>Frequently Asked Questions</h2>
                        <div style={{ display: 'grid', gap: '20px' }}>
                            <div>
                                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '8px' }}>Do Peenies expire?</h3>
                                <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>No, your Peenies never expire as long as you remain an active member.</p>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '8px' }}>Can I combine Peenies with other offers?</h3>
                                <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>Yes, Peenies can be combined with most ongoing promotions and sales.</p>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '8px' }}>How long does it take to receive Peenies?</h3>
                                <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>Peenies are credited instantly upon completing activities or within 24 hours of purchase confirmation.</p>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '8px' }}>Can I transfer Peenies to another account?</h3>
                                <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>Currently, Peenies are non-transferable and can only be used by the account owner.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default RewardsPage;